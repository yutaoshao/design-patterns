"""Exercise the real Git hook in a disposable clone of the documentation tree."""
from pathlib import Path
import json
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]


def exercise(root):
    # Isolate the test even when called by a Git client with a custom index.
    env = {k: v for k, v in os.environ.items() if not k.startswith('GIT_')}

    def run(*args, fails=False):
        result = subprocess.run(args, cwd=root, env=env, capture_output=True, text=True)
        assert bool(result.returncode) == fails, (args, result.stdout, result.stderr)
        return result.stdout + result.stderr

    def git(*args, **kwargs):
        return run('git', *args, **kwargs)

    def check(fails=False):
        return run(sys.executable, 'scripts/generate.py', '--check', fails=fails)

    for name in ['assets', 'patterns', 'docs', 'scripts', '.githooks']:
        shutil.copytree(ROOT / name, root / name)
    for name in ['README.md', 'index.html', 'foundations.html', 'ai.html', 'LICENSE', 'llms.txt', 'llms-full.txt']:
        shutil.copyfile(ROOT / name, root / name)
    git('init', '-q')
    git('config', 'user.name', 'Pattern test')
    git('config', 'user.email', 'test@example.invalid')
    git('config', 'commit.gpgSign', 'false')
    git('config', 'core.hooksPath', '.githooks')
    check()
    for generated in ('assets/catalog.js', 'assets/reference.js'):
        (root / generated).unlink()
    run(sys.executable, 'scripts/generate.py')
    check()
    for name in ('index.html', 'ai.html', 'foundations.html'):
        shell = (root / name).read_text()
        assert shell.index('assets/catalog.js') < shell.index('assets/layout.js')
    for file in (root / 'patterns').glob('*/*/index.html'):
        page = file.read_text()
        assert 'data-page="pattern"' in page and 'id="agent-help"' in page
        assert page.index('assets/reference.js') < page.index('assets/layout.js')
        assert '<dt>适用场景</dt>' in page and '<dt>验收清单</dt>' in page
    git('add', '.')
    git('commit', '-qm', 'baseline')
    design = root / 'docs/DESIGN.md'
    assert 'docs/DESIGN.md' in (root / 'llms.txt').read_text()
    assert design.read_text().strip() in (root / 'llms-full.txt').read_text()
    design.write_text(design.read_text() + '\n基础规范更新测试\n')
    git('add', 'docs/DESIGN.md')
    assert 'llms-full.txt' in check(fails=True)
    git('commit', '-qm', 'update foundations')
    assert '基础规范更新测试' in git('show', 'HEAD:llms-full.txt')
    check()
    item = root / 'patterns/feedback/test-refresh'
    shutil.copytree(root / 'patterns/feedback/refresh', item)
    doc = item / 'README.md'
    text = doc.read_text().replace('feedback/refresh', 'feedback/test-refresh').replace('刷新反馈', '新增模式测试')
    doc.write_text(text)
    git('add', 'patterns')
    assert 'llms.txt' in check(fails=True)
    doc.write_text(text.replace('新增模式测试', '未暂存测试'))
    git('commit', '-qm', 'add a pattern')
    for file in ['llms.txt', 'llms-full.txt', 'README.md', 'assets/catalog.js']:
        content = git('show', 'HEAD:' + file)
        assert '新增模式测试' in content and '未暂存测试' not in content
    catalog = json.loads(git('show', 'HEAD:assets/catalog.js').split(' = ', 1)[1])
    assert any(i['path'] == 'feedback/test-refresh' and i['en'] == 'Refresh Feedback' for i in catalog)
    styles = json.loads(git('show', 'HEAD:assets/reference.js').split(' = ', 1)[1])
    assert styles['patterns/feedback/test-refresh/demo.css'] == (item / 'demo.css').read_text()
    assert '未暂存测试' in doc.read_text()

    doc.write_text(text.replace('(refresh.js)', '(missing.js)'))
    git('add', 'patterns')
    assert 'missing.js' in git('commit', '-qm', 'broken', fails=True)
    marker = text.index('** ', text.index('## 交互规范')) + 3
    doc.write_text(text[:marker] + '立刻更新测试' + text[marker:])
    git('add', 'patterns')
    page = item / 'index.html'
    original = page.read_text()
    page.write_text(original + '<!-- local edit -->')
    assert '未暂存' in git('commit', '-qm', 'conflict', fails=True)
    assert 'local edit' in page.read_text()
    page.write_text(original)
    git('commit', '-qm', 'change a rule')
    assert '立刻更新测试' in page.read_text()
    check()
    shutil.rmtree(item)
    git('add', '-u')
    git('commit', '-qm', 'remove the test pattern')
    check()
    assert not git('diff', '--stat', 'HEAD~3', 'HEAD')
    print('通过：基础规范同步、模式增删改、部分暂存、链接校验、冲突保护和可重复生成')


if __name__ == '__main__':
    with tempfile.TemporaryDirectory() as folder:
        exercise(Path(folder))
