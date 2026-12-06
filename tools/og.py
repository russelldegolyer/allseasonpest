"""Make share preview images (img/og/<slug>.jpg, 1200x630) in the same style as the existing ones.

Usage: python3 tools/og.py [slug ...]   (no slugs = every page listed in JOBS)
Needs Playwright with Chromium. Uses the site's own fonts, logo and photos.
"""
import os, sys, asyncio, tempfile, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "_build"))
from data import TOWNS  # noqa: E402

# slug: (photo file in img/photos, headline, line under it, object-position of the photo)
JOBS = {
    "ant-control": ("spray-1100.webp", "Ant control in Jonesboro", "Part of general pest every two months, with free re-services.", "50% 40%"),
}
for t in TOWNS:
    photo, line = t["og"]
    size = {"spray": "1100", "truck-day": "1012", "truck-woods": "1012", "web-brush": "1012"}[photo]
    JOBS[t["slug"]] = (f"{photo}-{size}.webp", f"Pest control in {t['town']}", line, "50% 45%")

SMS_ICON = ('<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
            '<path d="M19.5 11.5a7.5 7.5 0 0 1-10.9 6.7L4.5 19.5l1.2-4.1A7.5 7.5 0 1 1 19.5 11.5Z"/>'
            '<path d="M8.75 11.5h.01M12 11.5h.01M15.25 11.5h.01"/></svg>')


def html(photo, h1, line, pos):
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face {{ font-family: Geist; src: url(fonts/geist.woff2) format("woff2"); font-weight: 100 900; }}
@font-face {{ font-family: GeistMono; src: url(fonts/geist-mono.woff2) format("woff2"); font-weight: 100 900; }}
* {{ margin: 0; box-sizing: border-box; }}
body {{ width: 1200px; height: 630px; background: #0b0b0b; font-family: Geist; color: #fff; overflow: hidden; }}
.glow {{ position: absolute; inset: 0; background: radial-gradient(40% 60% at 100% 100%, rgba(145,24,13,.45), transparent 70%); }}
.card {{ position: absolute; inset: 24px; border-radius: 24px; overflow: hidden; border: 1px solid rgba(255,255,255,.16);
        background: linear-gradient(160deg, #1d1d1f, #121213 60%, #0f0f10); }}
.photo {{ position: absolute; top: 0; right: 0; bottom: 0; width: 576px; }}
.photo img {{ width: 100%; height: 100%; object-fit: cover; object-position: {pos}; }}
.photo::after {{ content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #121213 0%, rgba(18,18,19,.6) 18%, rgba(18,18,19,0) 45%); }}
.body {{ position: absolute; left: 64px; top: 56px; width: 560px; }}
.logo {{ width: 136px; display: block; }}
h1 {{ margin-top: 72px; font-size: 76px; line-height: 80px; font-weight: 500; letter-spacing: -.035em;
      background: linear-gradient(90deg, #fff 55%, #bdbdbd); -webkit-background-clip: text; color: transparent; }}
p {{ margin-top: 24px; font-size: 24px; line-height: 36px; color: rgba(255,255,255,.72); max-width: 520px; text-wrap: balance; }}
.row {{ position: absolute; left: 64px; bottom: 56px; display: flex; align-items: center; gap: 24px; }}
.pill {{ display: flex; align-items: center; gap: 16px; height: 60px; padding: 0 8px 0 24px; border-radius: 999px;
        background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.18); font-size: 22px; }}
.ic {{ width: 44px; height: 44px; border-radius: 50%; background: #1f7cf5; display: grid; place-items: center; }}
.ic svg {{ width: 22px; height: 22px; }}
.url {{ font-family: GeistMono; font-size: 15px; letter-spacing: .18em; color: rgba(255,255,255,.6); }}
</style></head><body><div class="glow"></div><div class="card">
<div class="photo"><img src="img/photos/{photo}"></div>
<div class="body"><img class="logo" src="img/logo.svg"><h1>{h1}</h1><p>{line}</p></div>
<div class="row"><div class="pill">Text 870-919-7114<span class="ic">{SMS_ICON}</span></div><span class="url">ALLSEASONPESTLLC.COM</span></div>
</div></body></html>"""


async def main(slugs):
    from playwright.async_api import async_playwright
    tmp = tempfile.mkdtemp()
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()
            pg = await b.new_page(viewport={"width": 1200, "height": 630})
            for slug in slugs:
                photo, h1, line, pos = JOBS[slug]
                f = os.path.join(ROOT, f"_og_{slug}.html")
                open(f, "w").write(html(photo, h1, line, pos))
                try:
                    await pg.goto("file://" + f)
                    await pg.evaluate("document.fonts.ready")
                    await pg.wait_for_timeout(200)
                    png = os.path.join(tmp, slug + ".png")
                    await pg.screenshot(path=png)
                finally:
                    os.remove(f)
                from PIL import Image
                Image.open(png).convert("RGB").save(os.path.join(ROOT, "img", "og", slug + ".jpg"), quality=86, optimize=True, progressive=True)
                print("wrote img/og/" + slug + ".jpg")
            await b.close()
    finally:
        shutil.rmtree(tmp)


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1:] or list(JOBS)))
