# allseasonpestllc.com — project notes

- **Deploys:** Vercel publishes the `main` branch to the live site automatically on every push. Russell wants nothing to go live until he says "deploy".
  So all work goes on the `dev` branch (vercel.json turns off deployments for every branch except `main`). Commit and push `dev` freely.
  Only when Russell says "deploy": `git checkout main && git merge --ff-only dev && git push origin main`, then `git checkout dev`.
  Never commit or push straight to `main`.
- Pages are generated: edit `_build/data.py` / `_build/pages.py`, run `python3 _build/build.py`, commit the output (see README.md).
