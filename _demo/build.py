#!/usr/bin/env python3
"""Build demo/index.html (the 3D demo served at /demo) from its parts in this folder.

  page.html   the page: head, logo, header, story cards, drawer panels
  demo.css    the page's styles
  demo.js     the 3D scene, camera film, scroll controller and UI script

Run from the repo root:  python3 _demo/build.py
Needs Node (it runs `npx esbuild` to pack demo.js back down). Commit the rebuilt demo/index.html.

demo.js was recovered from a published bundle. Everything declared at its top level has a
descriptive name (STOPS, CAMERA_KEYS, buildHouse, Mosquito, World, ...); variables inside functions
are still the bundler's one- and two-letter names. Search it by name, by the text you can see on the
page (card copy is in page.html), or by film position, e.g. `p: 0.632` for "Pests follow edges in".
The build shortens names again (--minify-identifiers), so the served page stays small.
"""
import pathlib, subprocess, sys

here = pathlib.Path(__file__).resolve().parent
out = here.parent / "demo" / "index.html"
ESBUILD = "esbuild@0.24.0"

js = subprocess.run(
    ["npx", "--yes", ESBUILD, str(here / "demo.js"), "--minify-whitespace", "--minify-syntax", "--minify-identifiers",
     "--format=esm", "--charset=utf8", "--log-level=warning"],
    check=True, capture_output=True, text=True, encoding="utf-8").stdout.rstrip("\n")
if "</script" in js.lower():
    sys.exit("demo.js would close its own <script> tag; escape that string")
page = (here / "page.html").read_text(encoding="utf-8")
css = (here / "demo.css").read_text(encoding="utf-8")
for mark in ("/*__DEMO_CSS__*/", "/*__DEMO_JS__*/"):
    if page.count(mark) != 1:
        sys.exit(f"page.html must contain {mark} exactly once")
html = page.replace("/*__DEMO_CSS__*/", css).replace("/*__DEMO_JS__*/", js)
out.write_text(html, encoding="utf-8")
print(f"built {out.relative_to(here.parent)} ({len(html) // 1024} KB)")
