# allseasonpestllc.com — project notes

- **Deploys:** Vercel publishes the `main` branch to the live site automatically on every push. Russell wants nothing to go live until he says "deploy".
  So all work goes on the `dev` branch (vercel.json turns off deployments for every branch except `main`). Commit and push `dev` freely.
  Only when Russell says "deploy": `git checkout main && git merge --ff-only dev && git push origin main`, then `git checkout dev`.
  Never commit or push straight to `main`.
- Pages are generated: edit `_build/data.py` / `_build/pages.py`, run `python3 _build/build.py`, commit the output (see README.md).
- The 3D demo (/demo) uses the main site's header markup, /css/site.css and /js/site.js. After changing the header in `_build/pages.py` (or CSS_V / JS_V), also run `python3 _demo/build.py` and commit `demo/index.html`. Check the demo after big site.css changes.
