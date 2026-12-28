"""Rebuild the isolated sample from the recorded, already published Git tree."""
from pathlib import Path
import hashlib
import io
import json
import subprocess
import tarfile

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[2]
REF = "cf20ec6"
SOURCE = "company-site/"
commit = subprocess.check_output(["git", "rev-parse", REF], cwd=REPO, text=True).strip()
names = subprocess.check_output(["git", "ls-tree", "--name-only", commit, "company-site/"], cwd=REPO, text=True).splitlines()
names = [name for name in names if name.startswith(SOURCE + "assets") or name.endswith((".html", "/release.json", "/robots.txt"))]
snapshot = ROOT / "snapshot"
snapshot.mkdir(exist_ok=True)
proc = subprocess.Popen(["git", "archive", commit, *names], cwd=REPO, stdout=subprocess.PIPE)
files = {}
with tarfile.open(fileobj=proc.stdout, mode="r|") as archive:
    for entry in archive:
        if not entry.isfile():
            continue
        relative = Path(entry.name.removeprefix(SOURCE))
        if relative.is_absolute() or ".." in relative.parts:
            raise RuntimeError("Unexpected archive path")
        target = snapshot / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        data = archive.extractfile(entry).read()
        target.write_bytes(data)
        files[str(relative)] = hashlib.sha256(data).hexdigest()
if proc.wait() != 0:
    raise RuntimeError("Published snapshot extraction failed")
index = snapshot / "index.html"
markup = index.read_text()
markup = markup.replace("</head>", '<meta name="robots" content="noindex,nofollow">\n<link id="menuQuietStyle" rel="stylesheet" href="../menu-quiet.css?v=20261203a1">\n</head>')
index.write_text(markup)
(ROOT / "source.json").write_text(json.dumps({
    "publishedCommit": commit,
    "sourceCommit": json.loads((snapshot / "release.json").read_text())["source_commit"],
    "scope": "Main first-screen menu refinement sample only; original working tree and public deployment are unchanged.",
    "snapshotFilesBeforeSampleInjection": files,
}, ensure_ascii=False, indent=2) + "\n")
print(json.dumps({"snapshotFiles": len(files), "publishedCommit": commit}))
