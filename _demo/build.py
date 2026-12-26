#!/usr/bin/env python3
"""Build demo/index.html and js/demo.js (the 3D demo served at /demo) from the parts in this folder.

  page.html   the page: head, logo, header, story cards, drawer panels
  demo.css    the page's styles
  demo.js     the 3D scene, camera film, scroll controller and UI script

Run from the repo root:  python3 _demo/build.py
Needs Node: three.js and esbuild are installed once into _demo/node_modules (not committed), and
demo.js is packed together with the parts of three.js it uses into js/demo.js. The page loads that file
with its content hash in the address, so browsers keep it for a year. Commit both built files.

demo.js was recovered from a published bundle. Everything declared at its top level has a
descriptive name (STOPS, CAMERA_KEYS, buildHouse, Mosquito, World, ...); variables inside functions
are still the bundler's one- and two-letter names. Search it by name, by the text you can see on the
page (card copy is in page.html), or by film position, e.g. `p: 0.632` for "Pests follow edges in".
The build shortens names again, so the served file stays small.
"""
import hashlib, pathlib, re, subprocess, sys

here = pathlib.Path(__file__).resolve().parent
out = here.parent / "demo" / "index.html"
out_js = here.parent / "js" / "demo.js"
PACKAGES = {"three": "0.170.0", "esbuild": "0.24.0"}

if any(not (here / "node_modules" / name).is_dir() for name in PACKAGES):
    subprocess.run(["npm", "install", "--prefix", str(here), "--no-save", "--no-package-lock", "--silent",
                    *(f"{name}@{v}" for name, v in PACKAGES.items())], check=True)
subprocess.run([str(here / "node_modules" / ".bin" / "esbuild"), str(here / "demo.js"), "--bundle", "--minify",
                "--format=esm", "--charset=utf8", "--legal-comments=eof", "--log-level=warning", f"--outfile={out_js}"], check=True)
demo_v = hashlib.sha256(out_js.read_bytes()).hexdigest()[:10]
page = (here / "page.html").read_text(encoding="utf-8")

# The header is the main site's own header (same markup, styled by /css/site.css and driven by
# /js/site.js), so the demo always matches the site. Its source is _build/pages.py; the cache
# versions of the site's stylesheet and script come from there too.
site_src = (here.parent / "_build" / "pages.py").read_text(encoding="utf-8")
site_ns = {"__file__": str(here.parent / "_build" / "data.py"), "__name__": "data"}
exec(compile((here.parent / "_build" / "data.py").read_text(encoding="utf-8"), "data.py", "exec"), site_ns)
exec(re.search(r"^def header\(path\):.*?(?=^def )", site_src, re.S | re.M).group(0), site_ns)
css_v = re.search(r'^CSS_V = "([^"]+)"', site_src, re.M).group(1)
js_v = re.search(r'^JS_V = "([^"]+)"', site_src, re.M).group(1)
header_html = site_ns["header"]("/demo").replace('<a class="skip" href="#main">Skip to content</a>', "").strip("\n")
for mark in ("<!--__SITE_HEADER__-->", "__CSS_V__", "__JS_V__"):
    if mark not in page:
        sys.exit(f"page.html must contain {mark}")
page = page.replace("<!--__SITE_HEADER__-->", header_html).replace("__CSS_V__", css_v).replace("__JS_V__", js_v)
for key, val in {"__ICON_SMS__": site_ns["I"]["sms"], "__ICON_MAIL__": site_ns["I"]["mail"], "__ICON_NEXT__": site_ns["I"]["next"],
                 "__SMS__": site_ns["SMS"].replace("&", "&amp;"), "__MAILTO__": site_ns["MAILTO"].replace("&", "&amp;")}.items():
    page = page.replace(key, val)
sys.path.insert(0, str(here.parent / "tools"))
sys.dont_write_bytecode = True
from minify_css import strip
css = strip((here / "demo.css").read_text(encoding="utf-8"))
if page.count("/*__DEMO_CSS__*/") != 1 or "__DEMO_V__" not in page:
    sys.exit("page.html must contain /*__DEMO_CSS__*/ once, and __DEMO_V__")
page = re.sub(r"<!--.*?-->\n?", "", page, flags=re.S)  # notes for us, not for visitors
html = page.replace("/*__DEMO_CSS__*/", css).replace("__DEMO_V__", demo_v)
out.write_text(html, encoding="utf-8")
print(f"built {out.relative_to(here.parent)} ({len(html) // 1024} KB), js/demo.js ({out_js.stat().st_size // 1024} KB)")
