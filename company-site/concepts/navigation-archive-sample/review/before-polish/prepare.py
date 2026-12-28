"""Prepare two review pages from the recorded public source, without touching the live working copy."""
from pathlib import Path
import hashlib
import json
import os
import re
import shutil
import subprocess

root = Path(__file__).resolve().parent
repo = root.parents[2]
reference = root.parent / "menu-quiet-sample"
source = json.loads((reference / "source.json").read_text())
ref = source["publishedCommit"]
snapshot = root / "snapshot"
snapshot.mkdir(exist_ok=True)
(snapshot / "assets").mkdir(exist_ok=True)
for path in (reference / "snapshot").iterdir():
    if path.is_file():
        shutil.copy2(path, snapshot / path.name)
for path in (reference / "snapshot/assets").iterdir():
    destination = snapshot / "assets" / path.name
    if path.name == "js":
        shutil.copytree(path, destination, dirs_exist_ok=True)
    elif not destination.exists():
        destination.symlink_to(os.path.relpath(path, destination.parent), target_is_directory=path.is_dir())

def published(path):
    return subprocess.check_output(["git", "show", ref + ":company-site/" + path], cwd=repo).decode()

def substitute(text, old, new):
    if text.count(old) != 1:
        raise RuntimeError("Expected one source match: " + old[:100])
    return text.replace(old, new, 1)

home = published("index.html")
archive = published("archive.html")
pages = published("assets/js/pages.js")
(snapshot / "home-original.html").write_text(home)
(snapshot / "assets/js/pages-original.js").write_text(pages)
(snapshot / "archive-original.html").write_text(archive.replace('assets/js/pages.js?v=20261120b1', 'assets/js/pages-original.js?v=20261203'))
home = home.replace('</head>', '<meta name="robots" content="noindex,nofollow">\n<link rel="stylesheet" href="../home-sample.css?v=20261203b1">\n</head>')
(snapshot / "index.html").write_text(home)
signature = published("assets/js/signature.js")
signature = substitute(signature, "if (event.key === 'ArrowDown') { event.preventDefault(); visibleChildren()[0].focus(); }", "if (event.key === 'ArrowDown') { event.preventDefault(); trigger.click(); visibleChildren()[0]?.focus(); }")
(snapshot / "assets/js/signature.js").write_text(signature)
archive = re.sub(r'<main id="main">.*?</main>', (root / "archive-main.html").read_text().strip(), archive, flags=re.S)
archive = archive.replace('</head>', '<meta name="robots" content="noindex,nofollow">\n<link rel="stylesheet" href="../archive-sample.css?v=20261203b1">\n</head>')
(snapshot / "archive.html").write_text(archive)

pages = substitute(pages, 'var previous = null;\n      var pageSize = 10;', '''var previous = null;
      var pageSize = 10;
      var categoryNav = document.getElementById("archiveCategoryNav");
      if (categoryNav) data.categories.forEach(function (cat) {
        var link = el("a", "", esc(cat.label));
        link.href = "#" + cat.id + "/" + cat.boards[0];
        link.dataset.category = cat.id;
        categoryNav.appendChild(link);
      });''')
pages = substitute(pages, 'el("button", "tab", esc(boardName(cat, type)) +', 'el("button", "tab", esc(type.name) +')
pages = substitute(pages, 'var name = boardName(cat, board) + (group ? " · " + group.name : "");', 'var name = board.name + (group ? " · " + group.name : "");')
pages = substitute(pages, '<th scope="col">제목</th>', '<th scope="col">자료명 / 인정번호</th>')
pages = substitute(pages, '<th scope="col" class="archive-attachment">첨부</th>', '<th scope="col" class="archive-attachment">파일</th>')
pages = substitute(pages, 'var attachment = it.file ? "파일" : (it.video ? "영상" : (it.images || []).length ? "사진" : "—");', '''var attachment = it.video ? "영상" : (it.images || []).length ? "사진" : "—";
          if (it.file) {
            if (it.file.href) {
              var pdf = it.file.type === "application/pdf" || /\\.pdf$/i.test(it.file.name || "");
              attachment = '<a class="archive-row-file" href="' + esc(it.file.href) + '" target="_blank" rel="noopener" aria-label="' + esc(it.title) + ' 원문 열기 (새 창)">' + (pdf ? 'PDF' : '파일') + '</a>';
            } else attachment = '<span class="archive-pending">준비 중</span>';
          }
          var displayTitle = it.certificate && it.title.indexOf(it.certificate) === 0 ? it.title.slice(it.certificate.length).trim() : it.title;''')
pages = substitute(pages, '(it.tag ? \'<span class="archive-tag">\' + esc(it.tag) + \'</span>\' : \'\') + esc(it.title) + \'</a></td>\' +', '''esc(displayTitle) + (it.certificate ? '<span class="archive-document-code">' + esc(it.certificate) + '</span>' : '') + '</a></td>' +''')
pages = substitute(pages, 'function renderPost(cat, board, group, it, query, page) {\n        var post = el("article", "post");', '''function renderPost(cat, board, group, it, query, page) {
        var post = el("article", "post");
        post.appendChild(el("a", "post-back post-back-top", "목록으로"));''')
pages = substitute(pages, 'post.appendChild(el("a", "post-back", "← 목록으로"));\n        post.querySelector(".post-back").href = routeHash(cat, board, group, null, query, page);', '''post.appendChild(el("a", "post-back", "목록으로"));
        post.querySelectorAll(".post-back").forEach(function (link) { link.href = routeHash(cat, board, group, null, query, page); });''')
pages = substitute(pages, 'document.getElementById("archiveTitle").textContent = cat.name;', '''document.getElementById("archiveTitle").textContent = cat.label;
        if (categoryNav) categoryNav.querySelectorAll("a").forEach(function (link) {
          if (link.dataset.category === cat.id) link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
        });''')
(snapshot / "assets/js/pages.js").write_text(pages)
(root / "source.json").write_text(json.dumps({
    "publishedCommit": ref,
    "sourceCommit": source["sourceCommit"],
    "scope": "Separate homepage and archive sample; no change to working originals or public deployment.",
    "publishedHashes": {p: hashlib.sha256(published(p).encode()).hexdigest() for p in ["index.html", "archive.html", "assets/js/pages.js", "assets/data/archive.json"]},
    "originalSourceManifest": "../menu-quiet-sample/source.json",
    "assetStorage": "Unmodified asset folders are relative symlinks to the previous public snapshot; sample HTML and JavaScript are independent copies.",
    "changes": ["First-screen product selectors and primary/secondary buttons; activate the selected category before ArrowDown focus", "Archive category navigation, document-type tabs, title/code typography, direct source-file links, post return navigation"],
}, ensure_ascii=False, indent=2) + "\n")
print("Prepared independent main and archive samples from", ref)
