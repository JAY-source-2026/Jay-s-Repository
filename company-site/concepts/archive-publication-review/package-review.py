"""Verify the release package and copy only the approved archive changes."""
from pathlib import Path
from urllib.parse import urlsplit, unquote
import hashlib
import json
import re
import shutil
import subprocess

review = Path(__file__).resolve().parent
source = review.parents[2]
package = Path('/tmp/doenc-archive-package-20261203')
deployed = Path('/tmp/doenc-archive-pages-20261203')
sha = lambda path: hashlib.sha256(path.read_bytes()).hexdigest()
tracked = subprocess.check_output(['git', 'ls-files', '-z'], cwd=deployed).decode().strip('\0').split('\0')
before = {name: sha(deployed / name) for name in tracked}
expected = {
    'company-site/archive.html',
    'company-site/assets/css/archive-layout.css',
    'company-site/assets/js/pages.js',
    'company-site/release.json',
}
changed = []
references = 0
files = [path for path in package.rglob('*') if path.is_file()]
for path in files:
    name = path.relative_to(package).as_posix()
    assert not any(part in ('자료', 'docs', '.local-backups', 'concepts') for part in path.relative_to(package).parts), name
    if path.suffix in ('.html', '.css', '.js'):
        content = path.read_text()
        if path.suffix == '.html':
            values = re.findall(r'(?:href|src|poster)=[\"\']([^\"\']+)', content)
        elif path.suffix == '.css':
            values = re.findall(r'url\([\"\']?([^\)\"\']+)', content)
        else:
            values = re.findall(r'(?:from\s*|import\s*\(?)[\"\'](\.[^\"\']+)[\"\']', content)
        for value in values:
            url = urlsplit(value)
            if url.scheme or url.netloc or not url.path or url.path.startswith('/') or '$' in url.path:
                continue
            assert (path.parent / unquote(url.path)).exists(), f'{name}: missing {value}'
            references += 1
    if before.get(name) != sha(path):
        changed.append(name)
assert set(changed) == expected, changed
assert all((package / name).exists() for name in before if name.startswith('company-site/') and '/concepts/' not in name)
assert 'noindex' not in (package / 'company-site/archive.html').read_text()
release = json.loads((package / 'company-site/release.json').read_text())
assert release['source_commit'] == subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=source).decode().strip()
for name in changed:
    target = deployed / name
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(package / name, target)
for name, digest in before.items():
    if name not in changed:
        assert sha(deployed / name) == digest, name
result = {
    'passed': True,
    'source_commit': release['source_commit'],
    'base_deployment': subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=deployed).decode().strip(),
    'package_files': len(files),
    'checked_references': references,
    'changed_files': sorted(changed),
    'other_deployed_files_preserved': len(before) - len(set(before) & expected),
    'preserved_homepage_sha256': sha(deployed / 'company-site/index.html'),
    'sha256': {name: sha(package / name) for name in sorted(expected)},
}
(review / 'package-checks.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
print(json.dumps(result, ensure_ascii=False, indent=2))
