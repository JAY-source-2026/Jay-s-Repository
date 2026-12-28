from pathlib import Path
import base64
import re
import sys

root = Path(__file__).resolve().parent
stem = sys.argv[1] if len(sys.argv) > 1 else 'archive-polish'
assert stem in ['archive-polish', 'archive-final']
html = (root / (stem + '.template.html')).read_text()
for variant in ['polished', 'previous']:
    for device, width in [('desktop', 1366), ('mobile', 390)]:
        token = (variant + '_' + device).upper()
        source = root / 'review' / f'archive-{variant}-{width}.jpg'
        data = base64.b64encode(source.read_bytes()).decode()
        html = html.replace('src="' + token + '"', 'src="data:image/jpeg;base64,' + data + '"')
assert len(html.encode()) < 1024 * 1024
assert not re.search(r'src="[A-Z_]+"', html)
(root / 'review' / (stem + '-comparison.html')).write_text(html)
print('Archive comparison bytes:', len(html.encode()))
