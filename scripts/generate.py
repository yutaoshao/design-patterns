"""Build the online and offline indexes from the pattern READMEs (Python 3.9+)."""
import argparse
import html
import json
from pathlib import Path
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://yutaoshao.github.io/design-patterns/'
SECTIONS = ['适用场景', '不适用场景', '交互规范', '可配置项', '实现约束', '验收清单', '相关资源']
LINK = re.compile(r'\]\(([^)]+)\)')


def require(ok, message):
    if not ok:
        raise ValueError(message)


def replace_block(text, regex, value, name):
    matches = list(re.finditer(regex, text, re.S))
    require(len(matches) == 1, f'{name} 缺少唯一的生成区域')
    start, end = matches[0].span(1)
    return text[:start] + value + text[end:]


def read_pattern(root, folder, styles):
    key = folder.relative_to(root / 'patterns').as_posix()
    require(re.fullmatch('[a-z0-9-]+/[a-z0-9-]+', key), f'目录名无效 {key}')
    doc = (folder / 'README.md').read_text().strip()

    def field(prefix):
        values = [line[len(prefix):].strip() for line in doc.splitlines() if line.startswith(prefix)]
        require(len(values) == 1 and values[0], f'{key} 缺少或重复 {prefix}')
        return values[0]

    title, intent = field('# '), field('> ')
    require(field('- ID：') == key, f'{key} 的 ID 与目录不符')
    category, english, keywords = [field('- ' + name + '：') for name in ('分类', '英文名', '关键词')]
    chunks = re.split(r'^## (.+)$', doc, flags=re.M)
    require(chunks[1::2] == SECTIONS and all(x.strip() for x in chunks[2::2]), f'{key} 章节缺失、为空或顺序不符')
    sections = dict(zip(SECTIONS, chunks[2::2]))
    require('- [ ] ' in sections['验收清单'], f'{key} 缺少验收步骤')
    rules = []
    for line in sections['交互规范'].strip().splitlines():
        if not line.strip():
            continue
        pair = re.fullmatch(r'- \*\*([^*]+)\*\* (.+)', line)
        require(pair, f'{key} 规范行格式错误 {line}')
        label, content = map(html.escape, pair.groups())
        rules.append(f'<dt>{label}</dt><dd>{content}</dd>')

    for label in ('适用场景', '不适用场景'):
        value = html.escape(sections[label].strip().replace('`', ''))
        rules.append(f'<dt>{label}</dt><dd>{value}</dd>')
    checks = ''.join(f'<li>{html.escape(line[6:])}</li>'
                     for line in sections['验收清单'].splitlines() if line.startswith('- [ ] '))
    rules.append(f'<dt>验收清单</dt><dd><ul>{checks}</ul></dd>')

    resources = LINK.findall(sections['相关资源'])
    for needed in ('index.html', 'preview.png'):
        require(needed in resources, f'{key} 缺少链接 {needed}')
    require(any(link.endswith('.js') for link in resources), f'{key} 缺少实现链接')

    def absolute(match):
        href = match[1]
        target = (folder / href).resolve()
        require(target.is_relative_to(root) and target.is_file(), f'{key} 无效链接 {href}')
        return '](' + SITE + target.relative_to(root).as_posix() + ')'

    full = LINK.sub(absolute, doc)
    path = folder / 'index.html'
    page = path.read_text()
    for href in re.findall(r'(?:src|href)="([^"#]+)"', page):
        target = (folder / href).resolve()
        if target in (root / 'assets/catalog.js', root / 'assets/reference.js'):
            continue  # Both are regenerated below, including on a clean build.
        require(target.is_relative_to(root) and target.is_file(), f'{key} 页面资源不存在 {href}')
        if target.suffix == '.css':
            name = target.relative_to(root).as_posix()
            if name not in ('assets/site.css', 'assets/layout.css'):
                styles[name] = target.read_text()
    indent_match = re.search(r'^([ ]*)<dl>', page, re.M)
    require(indent_match, f'{key} 缺少规范列表')
    indent = indent_match[1] + '  '
    body = ''.join('\n' + indent + rule for rule in rules) + '\n' + indent[2:]
    page = replace_block(page, r'id="spec".*?<dl>(.*?)</dl>', body, key)
    alt = '<link rel="alternate" type="text/markdown" href="README.md">'
    if alt not in page:
        require('</head>' in page, f'{key} 缺少 head 结束标签')
        page = re.sub(r'^( *)</head>', r'\1  ' + alt + r'\n\1</head>', page, flags=re.M)
    if english.lower() not in keywords.lower():
        keywords += ' ' + english
    entry = dict(path=key, title=title, category=category, en=english, keywords=f'{keywords} {intent}'.lower())
    return entry, intent, keywords, full, page


def generate(root):
    entries, groups, outputs, styles = [], {}, {}, {}
    rows = ["", "| 分类 | 演示 | 我想要的效果 | 本地文档 |", "| --- | --- | --- | --- |"]
    guide = (root / 'docs/integration.md').read_text().strip()
    design = (root / 'docs/DESIGN.md').read_text().strip()
    require(design, '基础设计规范 docs/DESIGN.md 不能为空')
    full = ['# 交互图鉴 · 完整交互规范', guide, design]
    folders = sorted(p for p in (root / 'patterns').glob('*/*') if p.is_dir())
    require(folders, '未找到设计模式')
    for folder in folders:
        require(folder.resolve().is_relative_to(root), '模式目录必须在仓库内')
        entry, intent, keywords, content, page = read_pattern(root, folder, styles)
        key, title, category = entry['path'], entry['title'], entry['category']
        require(all(item['title'] != title for item in entries), f'模式重名 {title}')
        entries.append(entry)
        relative = f'patterns/{key}/'
        link = SITE + relative
        groups.setdefault(category, []).append(f'- [{title}]({link}README.md): {intent} {keywords}')
        full.append(content)
        rows.append(f'| {category} | [{title}]({link}) | {intent} | [规范与源码]({relative}README.md) |')
        outputs[relative + 'index.html'] = page

    index = ['# 交互图鉴 · Design Patterns',
             '> 面向 AI 编程助手的中文交互设计模式库。按用户的日常描述选取可组合的行为规范。',
             '先判断适用条件和例外，按需读取条目。沿用目标项目组件和视觉风格，按验收清单验证。示例数据与计时只用于演示。',
             '## 接入指南', f'- [如何选择、组合和验证模式]({SITE}docs/integration.md)',
             '## 基础设计规范',
             f'- [极简中性]({SITE}docs/DESIGN.md): 黑白灰、深浅主题、颜色、排版、间距、圆角、阴影、图标、动效与验收。统一风格时先读此文。']
    for name, lines in groups.items():
        index.extend(['## ' + name, '\n'.join(lines)])
    index.extend(['## Optional', f'- [完整规范]({SITE}llms-full.txt): 需要离线阅读或跨模式比较时使用。'])
    outputs['llms.txt'] = '\n\n'.join(index) + '\n'
    outputs['llms-full.txt'] = '\n\n---\n\n'.join(full) + '\n'
    outputs['README.md'] = replace_block((root / 'README.md').read_text(),
        r'<!-- patterns:start -->\n(.*?)<!-- patterns:end -->', '\n'.join(rows) + '\n', 'README.md')
    # Keep the curated first rows stable. New patterns follow in directory order.
    order = ('feedback/refresh', 'feedback/submit-feedback', 'feedback/hover-states',
             'overlays/menu', 'overlays/popover', 'overlays/submenu', 'overlays/tooltip',
             'dialogs/zoom', 'dialogs/backdrop', 'forms/field-group', 'forms/input-visibility',
             'data/wide-table', 'canvas/pan-zoom', 'navigation/progress-disclosure')
    entries.sort(key=lambda e: order.index(e['path']) if e['path'] in order else len(order))
    outputs['assets/catalog.js'] = 'window.atlasItems = ' + json.dumps(entries, ensure_ascii=False, indent=2) + '\n'
    # Offline file pages cannot reliably read external style sheets through CSSOM.
    outputs['assets/reference.js'] = 'window.atlasStyles = ' + json.dumps(styles, ensure_ascii=False, indent=2) + '\n'
    for name in outputs:
        require((root / name).resolve() == root / name, f'生成目标不能是符号链接 {name}')
    return {name: value for name, value in outputs.items()
            if not (root / name).exists() or (root / name).read_text() != value}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--check', action='store_true')
    mode.add_argument('--staged', action='store_true')
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as tmp:
        root = ROOT
        if args.staged:
            # Materialize only the index, so partial commits never publish other edits.
            root = Path(tmp).resolve()
            subprocess.run(['git', 'checkout-index', '--all', f'--prefix={root}/'], cwd=ROOT, check=True)
        changed = generate(root)
        if args.check and changed:
            raise ValueError('请运行 python3 scripts/generate.py 更新 ' + ', '.join(changed))
        if args.staged:
            for name, value in changed.items():
                path = ROOT / name
                staged = root / name
                require(path.resolve() == path, f'请移除生成路径的符号链接 {name}')
                same = path.exists() == staged.exists() and (not path.exists() or path.read_bytes() == staged.read_bytes())
                require(same or (path.exists() and path.read_text() == value), f'{name} 有未暂存改动，请先整理再提交')
        for name, value in changed.items():
            (ROOT / name).write_text(value)
        if args.staged and changed:
            subprocess.run(['git', 'add', '--', *changed], cwd=ROOT, check=True)
        print('更新 ' + ', '.join(changed) if changed else '交互规范、页面与索引一致')


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError) as error:
        raise SystemExit(str(error))
