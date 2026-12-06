# allseasonpestllc.com — project notes

One Claude session owns this whole repo: the website and the 3D demo (`_demo/`, `demo/`) — since Dec 6 2026 there is no separate demo session. The app (bugRoots, repo aspc.crm) has its own session — don't touch it from here.

## When Russell says "deploy"
Only the exact word "deploy" counts. Then, in order:
1. `git fetch` and rebase `dev` on `origin/dev` (other sessions may have pushed; never force-push).
2. `python3 _build/build.py` and `python3 _demo/build.py`; commit any rebuilt output.
3. Checks: `python3 tools/audit_security.py` (also runs as the pre-push hook) — must be 0 findings.
4. `git checkout main && git merge --ff-only dev && git push origin main && git checkout dev && git push origin dev`.
5. Confirm it's live: the page's `site.min.css?v=` matches `CSS_V`, and new files answer 200.
6. Update these notes for anything added or changed since the last deploy, in the same pass.

## Branches
- Vercel publishes `main` on every push; `vercel.json` turns deploys off for every other branch. All work goes on `dev`; never commit straight to `main`.
- The default fetch only tracks main: `git config --add remote.origin.fetch '+refs/heads/dev:refs/remotes/origin/dev'` after a fresh clone.

## How things work now
- **Generated pages:** edit `_build/data.py` / `_build/pages.py`, run `python3 _build/build.py`, commit the output (README.md lists the files).
- **Styles:** edit `css/site.css` by hand. The build writes `css/site.min.css` (comments/spacing stripped and rules a later identical rule fully overrides removed, by `tools/minify_css.py`) — pages load the .min file; never edit it. The demo still loads `site.css`. Bump `CSS_V` / `JS_V` in `_build/pages.py` after any CSS/JS change.
- **Demo shares the site:** /demo uses the site header markup, `site.css` and `site.js`. After header or CSS_V/JS_V changes run `python3 _demo/build.py` and commit `demo/index.html`.
- **Spacing grid (Dec 2026):** every space, size and corner on 4/8 (4 8 12 16 24 32 40 48 64 96), text line heights on 4px steps. Phone gutter 24, bleed cards 8 from the screen. Heading sizes are pinned per tier (≤559, 560–700, 701–899, 900–1279, 1280+) with line height ≥ size + 4. The grid passes are layered blocks at the end of site.css ("Phase 1…5").
- **Self-sizing headlines:** the home hero headline and the slanted headline on service and town pages size themselves. The latter by `js/fit.js`, loaded right after the h1 (not deferred) so it's sized before first paint. Never pin their font-size or line-height in px.
- **Fonts:** Geist (body), Geist Mono (labels), Barlow 700 (slanted headlines), self-hosted. "Geist Fallback" / "Barlow Fallback" are Arial with measured size/ascent overrides so nothing shifts when the fonts load.
- **Motion:** everyday buttons settle in .16s with no overshoot; the phone menu opens in ~.3s (rows 20ms apart) and closes ~30% faster; moving things ease in-out. Only the swipe-to-log-in knob springs. Reduced motion is respected.
- **Privacy page** must fit one screen on phones and laptops (check 375×557 up to 1920×1080). It lists Microsoft 365, Supabase, Resend, push service, backups, Vercel, Google Fonts/jsDelivr (demo).
- **Town pages** (Lake City, Brookland, Paragould, Bono) use the same slanted headline hero as the service pages; the town name never splits across lines. Content lives in `TOWNS` in `data.py`: own description and lead, an "Around <town>" block (location, landscape, what to watch for), three FAQs, links to the other towns. Keep it to checkable facts about the town and general pest behavior; no claims about how often we're there or what we've found there (Russell had nothing town-specific to add, Dec 2026). The header "Serving" pill shows that town and holds still on its own page; elsewhere it cycles.
- **FAQs:** home (`FAQ` in pages.py), each service page (`SERVICE_FAQ` in data.py) and each town page; all get FAQPage schema. Answers only use facts already stated on the site.
- **Share images:** `img/og/<slug>.jpg`, 1200×630. `python3 tools/og.py [slug…]` makes new ones in the house style (needs Playwright); ant control and the town pages have their own.
- **Service/town hero on computers** sizes to its content (Phase 6 block at the end of site.css), not the full screen.
- **Security:** headers and CSP in `vercel.json` (script-src hash-pinned; the demo has its own CSP). Pages send `Access-Control-Allow-Origin` as the site itself instead of Vercel's default `*`; css/js/img/fonts/textures keep `*` so the app can still use them. Redirects: HSTS is `includeSubDomains; preload` and `middleware.js` sends the apex to www (308) with that header on the redirect, since Vercel redirects only carry its default HSTS. Vercel → Domains has allseasonpestllc.com connected to Production, not a domain redirect (done Dec 6 2026). Submitted to hstspreload.org Dec 6 2026 (pending). Never drop `preload`/`includeSubDomains` from the HSTS header, the apex 308 or `middleware.js`, or the domain gets removed from the list. After preload, browsers skip the http hop, so typing allseasonpestllc.com is one hop to www. Every subdomain must stay HTTPS-only. `.vercelignore` keeps `_build`, `_demo`, `tools`, `.githooks`, `.github` and test screenshots (`fit_*.png`, `x-*.png`) off the site. `tools/audit_security.py` + `tools/verify_deploy.sh <url>` (live check); CI runs the audit.
- **Booking** is by text or email only — the site collects nothing (no forms, cookies or tracking).

## How the 3D demo works now (Dec 2026)
- **Files:** edit `_demo/page.html` (markup, story cards), `_demo/demo.css`, `_demo/demo.js`; `python3 _demo/build.py` (needs Node: `npx esbuild@0.24.0`) writes `demo/index.html`. The build pulls the site header from `_build/pages.py` `header("/demo")`, the `SMS`/`MAILTO` links and icons from `data.py`, and `CSS_V`/`JS_V`. Placeholders in page.html: `<!--__SITE_HEADER__-->`, `__SMS__`, `__MAILTO__`, `__ICON_*__`, `__CSS_V__`, `__JS_V__`.
- **Engine:** three.js r170 from jsDelivr (import map + modulepreloads in page.html). Textures and baked lighting in `demo/textures/` (the bake was made with the old steps and chairs; it is ambient only). Quality tiers high/mid/low are picked per device.
- **Camera film:** the scroll drives a film position 0–1 that loops. `CAMERA_KEYS` (search `p: 0.612` etc.) set each shot; `STOPS` are where it rests; `MOVE` sets pacing between them. Story cards are `<section class="beat" data-stop="…">` in page.html; an empty `beat-empty` keeps the camera pause with no text. Deep links: `/demo?at=spider|nest|ticks|bucket|anthill|ants|home…`. Per-key `shift` moves the picture right on computers (the home stop uses 1.9; the total is capped at 0.3 of the width so tablets keep the whole house); per-key `tilt` (degrees) aims up on upright phones only (the wasp nest uses 5 to sit below the top controls).
- **Test switches:** `?tier=high|mid|low`, `?stats` (frame rate), `?debug` (shader error checks). Test hooks on `window`: `__ready`, `__manual()`, `__engine`, `__world`, `__journey`, `__pacing`.
- **Bug tags (field guide):** `FIELD_GUIDE` (copy) and `CREATURE_STOPS` in demo.js. Each creature gets a ring plus a "What's this?" tag placed in the clear middle of the screen (`clearArea()`), with a line back to the creature. Computers: hover shows the shared hover card (`#peek`, `showPeek`/`hidePeek`), moving away hides it. Phones: tap opens the sheet (`#drawer`, bug mode); swiping down on its top folds it to a short view (`setSheetShort`), down again closes. Found creatures are remembered in the browser.
- **House spots:** `HOTSPOT_INFO` in demo.js; the same hover card on computers and the same sheet on phones (`openSpot`).
- **Look:** the demo uses the site's tokens and components (`.btn`, `.h2` silver, labels, glass pills) from site.css; demo.css only adds what the film needs and ends with a 4/8 grid pass block. No footer on the demo; contact links live in the sheet.
- **Copy rules:** demo wording must match the live site (`_build/data.py`): wasps included with general pest; ticks and fleas are a yard add-on, outside only; general pest every two months; unlimited free re-services; no mosquito treatment; never show a license number.
- **Text shade:** on computers each story card has a soft dark radial shade behind it (`.beat::before`, end of demo.css) so the text reads over busy shots; the home card's paragraph is held to 416px. When the scene list folds away on a computer, the "Found" count moves up under the dial.
- **Testing headless:** serve the repo root (`python3 -m http.server`) and use Playwright Chromium with `--use-gl=angle --use-angle=swiftshader`. Frames there take ~1 s, so timers and CSS transitions look stuck in screenshots; judge motion on a real device. For a settled frame at a stop, call `__place(__journey.stops[i], 24, 1/8)` before the screenshot (a plain wait catches the camera mid-move).

