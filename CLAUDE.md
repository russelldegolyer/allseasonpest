# allseasonpestllc.com — project notes

Two Claude sessions work here: one on the website (this repo) and one on the 3D demo (`_demo/`, `demo/`). The app (bugRoots, repo aspc.crm) has its own session — don't touch it from here.

## When Russell says "deploy"
Only the exact word "deploy" counts. Then, in order:
1. `git fetch` and rebase `dev` on `origin/dev` (the demo session pushes too; never force-push).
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
- **Town pages** (Lake City, Brookland, Paragould, Bono) use the same slanted headline hero as the service pages; the town name never splits across lines.
- **Security:** headers and CSP in `vercel.json` (script-src hash-pinned; the demo has its own CSP). `.vercelignore` keeps `_build`, `_demo`, `tools`, `.githooks`, `.github` and test screenshots (`fit_*.png`, `x-*.png`) off the site. `tools/audit_security.py` + `tools/verify_deploy.sh <url>` (live check); CI runs the audit.
- **Booking** is by text or email only — the site collects nothing (no forms, cookies or tracking).
