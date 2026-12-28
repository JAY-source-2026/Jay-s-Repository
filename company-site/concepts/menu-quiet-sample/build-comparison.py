from pathlib import Path
import base64

root = Path(__file__).resolve().parent
html = (root / "comparison.template.html").read_text()
for token, name in {
    "QUIET_DESKTOP_IMAGE": "quiet-1366.jpg",
    "QUIET_MOBILE_IMAGE": "quiet-390.jpg",
    "ORIGINAL_DESKTOP_IMAGE": "original-1366.jpg",
    "ORIGINAL_MOBILE_IMAGE": "original-390.jpg",
}.items():
    image = base64.b64encode((root / "review" / name).read_bytes()).decode()
    html = html.replace(token, "data:image/jpeg;base64," + image)
target = root / "review" / "comparison.html"
target.write_text(html)
assert len(html.encode()) < 1024 * 1024
print(target, len(html.encode()))
