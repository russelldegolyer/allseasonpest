#!/usr/bin/env python3
"""Security audit for this repo. Standard library only, no network, under a second.

    python3 -I tools/audit_security.py              # exit 0 = clean, 1 = findings
    python3 -I tools/audit_security.py --self-test  # proves every check can fail

Findings marked CRIT mean something private would publish, a secret would reach the
browser, or a protection the Content-Security-Policy depends on is lost.
Fix the site, never the policy: don't add 'unsafe-inline' or 'unsafe-eval' to pass.
"""
import json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

# ---- per-repo settings --------------------------------------------------------------
# REPO is detected from what's present; each block names what gets published and where
# headers live. Everything else below is shared.
if os.path.exists(os.path.join(ROOT, "build.mjs")):          # bugRoots
    REPO = "bugRoots"
    HOST_CONFIG = "vercel/vercel.json"
    PUBLISH_DIR_EXPECTED = "public"                           # vercel/public = copy of site/
    BUILD_DIRS = ["site"]                                     # what gets copied there (if built)
    SOURCE_DIRS = ["src", "vercel/api", "setup", "supabase"]
    HTML_CSP = "meta"                                         # the script CSP lives in the built page
    BIG_FILE_OK = re.compile(r"^(imagery|geo)/")              # map tiles are big on purpose
    PRIVACY_PAGE = None
else:                                                         # the website
    REPO = "website"
    HOST_CONFIG = "vercel.json"
    PUBLISH_DIR_EXPECTED = None                               # repo root, filtered by .vercelignore
    BUILD_DIRS = ["."]
    SOURCE_DIRS = ["js", "_build"]
    HTML_CSP = "header"
    BIG_FILE_OK = re.compile(r"^demo/")
    PRIVACY_PAGE = "privacy.html"

findings = []


def add(sev, where, msg):
    findings.append((sev, where, msg))


def rel(p):
    return os.path.relpath(p, ROOT)


def walk(dirs, exts=None, skip=("node_modules", ".git", "vendor")):
    for d in dirs:
        base = os.path.join(ROOT, d)
        if not os.path.isdir(base):
            continue
        for dp, dn, fn in os.walk(base):
            dn[:] = [x for x in dn if x not in skip and not (d == "." and x.startswith(("_", ".")))]
            for f in fn:
                if exts is None or f.endswith(exts):
                    yield os.path.join(dp, f)


def read(p):
    try:
        return open(p, encoding="utf-8", errors="replace").read()
    except OSError:
        return ""


def line_of(text, idx):
    return text.count("\n", 0, idx) + 1


# ---- checks: each takes text (or data) and returns a list of problems ---------------
SECRET_PATTERNS = [
    ("private key", re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----")),
    ("AWS key", re.compile(r"\bAKIA[0-9A-Z]{16}\b")),
    ("GitHub token", re.compile(r"\bgh[pousr]_[A-Za-z0-9]{30,}\b")),
    ("sk- API key", re.compile(r"\bsk-(?:live_|proj-)?[A-Za-z0-9]{20,}\b")),
    ("Stripe secret", re.compile(r"\b(?:sk|rk)_live_[A-Za-z0-9]{16,}\b")),
    ("Resend key", re.compile(r"\bre_[A-Za-z0-9]{8,}_[A-Za-z0-9]{16,}\b")),
    ("Supabase secret key", re.compile(r"\bsb_secret_[A-Za-z0-9_-]{10,}")),
    ("hard-coded password", re.compile(r"""(?i)\bpassword\s*[:=]\s*['"][^'"\s]{6,}['"]""")),
]
JWT = re.compile(r"\beyJ[A-Za-z0-9_-]{10,}\.(eyJ[A-Za-z0-9_-]{10,})\.[A-Za-z0-9_-]{10,}")


def jwt_role(payload_b64):
    import base64
    try:
        pad = "=" * (-len(payload_b64) % 4)
        return json.loads(base64.urlsafe_b64decode(payload_b64 + pad)).get("role")
    except Exception:
        return None


def check_secrets(text):
    out = []
    for name, rx in SECRET_PATTERNS:
        for m in rx.finditer(text):
            out.append((m.start(), name))
    for m in JWT.finditer(text):
        role = jwt_role(m.group(1))
        if role and role != "anon":
            out.append((m.start(), f"JWT with role '{role}' (only anon may reach the browser)"))
    return out


EXEC = [
    ("eval(", re.compile(r"(?<![\w.$])eval\s*\(")),
    ("new Function", re.compile(r"\bnew\s+Function\s*\(")),
    ("string setTimeout/setInterval", re.compile(r"\bset(?:Timeout|Interval)\s*\(\s*['\"`]")),
    ("javascript: URL", re.compile(r"""(?i)(?:href|src|action)\s*=\s*['"]?\s*javascript:""")),
    ("document.write", re.compile(r"\bdocument\.write(?:ln)?\s*\(")),
]


def check_exec(text):
    return [(m.start(), name) for name, rx in EXEC for m in rx.finditer(text)]


INLINE_HANDLER = re.compile(r"""<[a-zA-Z][^>]*\son[a-z]+\s*=\s*['"]""")


def check_inline_handlers(text):
    return [(m.start(), "inline on…= handler (use data-a / addEventListener)") for m in INLINE_HANDLER.finditer(text)]


def parse_csp(value):
    d = {}
    for part in value.split(";"):
        bits = part.split()
        if bits:
            d[bits[0].lower()] = bits[1:]
    return d


REQUIRED_CSP = {"default-src": "'self'", "object-src": "'none'", "base-uri": "'none'"}


def check_csp(value, need_frame=True):
    """Problems with a script-bearing CSP. Returns (crit, warn) lists."""
    crit, warn = [], []
    d = parse_csp(value)
    locked = d.get("default-src") == ["'none'"]          # stricter than 'self': fine
    for k, v in REQUIRED_CSP.items():
        if k == "default-src" and locked:
            continue
        if v not in d.get(k, []):
            crit.append(f"CSP lacks {k} {v}")
    script = d.get("script-src", d.get("default-src", []))
    if "'self'" not in script and not (locked and script and all(x.startswith("'sha") for x in script)):
        crit.append("CSP script-src lacks 'self'")
    if "'unsafe-inline'" in script or "'unsafe-eval'" in script:
        crit.append("CSP script-src allows unsafe-inline/unsafe-eval")
    if any("unsafe-eval" in x for x in d.get("default-src", [])):
        crit.append("CSP default-src allows unsafe-eval")
    if need_frame and "'none'" not in d.get("frame-ancestors", []):
        crit.append("CSP lacks frame-ancestors 'none'")
    if "'unsafe-inline'" in d.get("style-src", []):
        warn.append("CSP style-src allows 'unsafe-inline' (inline styles; script is still locked)")
    return crit, warn


def check_password_forms(text):
    out = []
    for m in re.finditer(r"<form\b[^>]*>", text):
        end = text.find("</form>", m.end())
        body = text[m.end(): end if end > 0 else m.end() + 3000]
        if 'type="password"' in body and not re.search(r'method\s*=\s*["\']post["\']', m.group(0), re.I):
            out.append((m.start(), "form with a password field is not method=\"post\""))
    return out


# ---- the audit ----------------------------------------------------------------------
def audit():
    cfg_path = os.path.join(ROOT, HOST_CONFIG)
    if not os.path.exists(cfg_path):
        add("CRIT", HOST_CONFIG, "host config missing")
        return
    try:
        cfg = json.load(open(cfg_path))
    except ValueError as e:
        add("CRIT", HOST_CONFIG, f"not valid JSON: {e}")
        return

    # publish folder
    if PUBLISH_DIR_EXPECTED and cfg.get("outputDirectory") != PUBLISH_DIR_EXPECTED:
        add("CRIT", HOST_CONFIG, f"outputDirectory is {cfg.get('outputDirectory')!r}, expected {PUBLISH_DIR_EXPECTED!r}")
    if REPO == "website":
        ign = read(os.path.join(ROOT, ".vercelignore"))
        for must in ("_build", "README.md", "CLAUDE.md", "tools", "_demo"):
            if os.path.exists(os.path.join(ROOT, must)) and must not in ign:
                add("CRIT", ".vercelignore", f"{must} would be published")

    # headers
    rules = cfg.get("headers", [])
    if not rules:
        add("CRIT", HOST_CONFIG, "no headers configured")
    seen = {}
    for r in rules:
        keys = [h["key"].lower() for h in r.get("headers", [])]
        for k in keys:
            if keys.count(k) > 1:
                add("FAIL", HOST_CONFIG, f"{r['source']}: header {k} set twice in one rule")
        for k in set(keys):
            seen.setdefault((r["source"], k), 0)
            seen[(r["source"], k)] += 1
    for (src, k), n in seen.items():
        if n > 1:
            add("FAIL", HOST_CONFIG, f"{src}: {k} set by {n} rules")
    catch = [r for r in rules if r["source"] in ("/(.*)",)]
    hdr = {h["key"].lower(): h["value"] for r in catch for h in r["headers"]}
    for k in ("x-content-type-options", "referrer-policy", "permissions-policy", "cross-origin-opener-policy", "x-frame-options"):
        if k not in hdr:
            add("FAIL", HOST_CONFIG, f"/(.*) lacks {k}")
    if hdr.get("x-frame-options", "").upper() not in ("", "DENY"):
        add("FAIL", HOST_CONFIG, "X-Frame-Options should be DENY")
    if REPO == "website":
        hsts = hdr.get("strict-transport-security", "")
        m = re.search(r"max-age=(\d+)", hsts)
        if not m or int(m.group(1)) < 31536000:
            add("CRIT", HOST_CONFIG, "HSTS missing or under one year")
    if HTML_CSP == "header":
        pages_rule = [r for r in rules if r["source"] in ("/(.*)", "/((?!demo).*)")]
        csp = next((h["value"] for r in pages_rule for h in r["headers"] if h["key"].lower() == "content-security-policy"), "")
        if not csp:
            add("CRIT", HOST_CONFIG, "no Content-Security-Policy header")
        else:
            c, w = check_csp(csp)
            for x in c: add("CRIT", HOST_CONFIG, x)
            for x in w: add("WARN", HOST_CONFIG, x)
    elif "frame-ancestors 'none'" not in hdr.get("content-security-policy", ""):
        add("CRIT", HOST_CONFIG, "header CSP lacks frame-ancestors 'none' (a meta CSP can't set it)")

    # built pages: CSP in the page, forms, inline handlers, junk, size
    pages = [p for p in walk(BUILD_DIRS, (".html",)) if "/demo/" not in p and not rel(p).startswith(("demo", "_"))]
    if REPO == "bugRoots" and not pages:
        add("WARN", "site/", "no build found; run ./tools/package_site.sh to audit the built pages too")
    for p in pages:
        t = read(p)
        if HTML_CSP == "meta":
            m = re.search(r'http-equiv="Content-Security-Policy"\s+content="([^"]+)"', t)
            if not m:
                add("CRIT", rel(p), "page has no Content-Security-Policy meta tag")
            else:
                c, w = check_csp(m.group(1), need_frame=False)
                for x in c: add("CRIT", rel(p), x)
                for x in w: add("WARN", rel(p), x)
        for i, msg in check_password_forms(t) + check_inline_handlers(t):
            add("FAIL", f"{rel(p)}:{line_of(t, i)}", msg)
    for p in walk(BUILD_DIRS):
        r = rel(p) if BUILD_DIRS != ["."] else rel(p)
        sub = os.path.relpath(p, os.path.join(ROOT, BUILD_DIRS[0]))
        if os.path.basename(p) in (".DS_Store", "Thumbs.db") or p.endswith((".bak", ".swp", "~")):
            add("CRIT", r, "junk file in the published folder")
        if REPO == "bugRoots" and p.endswith((".md", ".py", ".sh", ".sql")):
            add("CRIT", r, "notes or source file in the published folder")
        if os.path.getsize(p) > 5 * 1024 * 1024 and not BIG_FILE_OK.match(sub):
            add("FAIL", r, "file over 5 MB in the published folder")

    # source: secrets, string execution, inline handlers, password forms in templates
    scan = list(walk(SOURCE_DIRS, (".js", ".mjs", ".html", ".py", ".json", ".sql", ".css")))
    scan += list(walk(BUILD_DIRS, (".html", ".js", ".json", ".css")))
    scan += [os.path.join(ROOT, f) for f in os.listdir(ROOT) if f.endswith((".html", ".json", ".js", ".mjs"))]
    me = os.path.abspath(__file__)
    for p in sorted(set(scan)):
        if os.path.abspath(p) == me or "/vendor/" in p or "/node_modules/" in p:
            continue
        t = read(p)
        for i, msg in check_secrets(t):
            add("CRIT", f"{rel(p)}:{line_of(t, i)}", msg)
        if p.endswith((".js", ".mjs", ".html")):
            for i, msg in check_exec(t):
                add("FAIL", f"{rel(p)}:{line_of(t, i)}", msg)
            if REPO == "bugRoots" and p.endswith((".js", ".mjs")):
                for i, msg in check_password_forms(t) + check_inline_handlers(t):
                    add("FAIL", f"{rel(p)}:{line_of(t, i)}", msg)

    # privacy page describes outside services by role and names no vendors (Russell, Dec 15 2026:
    # naming them showed how the app is built), and no cookies are set
    if PRIVACY_PAGE:
        pt = read(os.path.join(ROOT, PRIVACY_PAGE)).lower()
        body = pt.split("<main", 1)[-1]
        for svc in ("vercel", "supabase", "resend", "microsoft", "jsdelivr", "github"):
            if svc in body:
                add("FAIL", PRIVACY_PAGE, f"privacy page names {svc}")
        js = "".join(read(p) for p in walk(["js"], (".js",)))
        if "document.cookie" in js and "no cookies" in pt:
            add("FAIL", PRIVACY_PAGE, "page says no cookies but the script writes document.cookie")


# ---- self-test: every check must catch a planted problem ----------------------------
def self_test():
    bad = {
        "secret: private key": check_secrets("-----BEGIN RSA PRIVATE KEY-----"),
        "secret: GitHub token": check_secrets("ghp_" + "a" * 36),
        "secret: Supabase secret": check_secrets("sb_secret_" + "x" * 20),
        "secret: service_role JWT": check_secrets("eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoic2VydmljZV9yb2xlIn0.c2lnbmF0dXJlc2lnbmF0dXJl"),
        "exec: eval": check_exec("x = eval(code)"),
        "exec: new Function": check_exec("new Function('a', b)"),
        "exec: string timeout": check_exec("setTimeout('go()', 9)"),
        "exec: javascript: URL": check_exec('<a href="javascript:alert(1)">'),
        "inline handler": check_inline_handlers('<button onclick="go()">'),
        "password form GET": check_password_forms('<form id="x"><input type="password"></form>'),
        "CSP unsafe-inline script": check_csp("default-src 'self'; script-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'")[0],
        "CSP missing object-src": check_csp("default-src 'self'; script-src 'self'; base-uri 'none'; frame-ancestors 'none'")[0],
        "CSP with no script rule": check_csp("default-src *; object-src 'none'; base-uri 'none'; frame-ancestors 'none'")[0],
    }
    good = {
        "anon JWT allowed": check_secrets("eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoiYW5vbiJ9.c2lnbmF0dXJlc2lnbmF0dXJl"),
        "hash-only CSP": check_csp("default-src 'none'; script-src 'sha256-x'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'")[0],
        "clean CSP": check_csp("default-src 'self'; script-src 'self' 'sha256-x'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'")[0],
        "POST password form": check_password_forms('<form method="post"><input type="password"></form>'),
        "data-a handler": check_inline_handlers('<button data-a="go">'),
    }
    ok = True
    for name, res in bad.items():
        print(("PASS " if res else "FAIL ") + f"catches {name}")
        ok &= bool(res)
    for name, res in good.items():
        print(("PASS " if not res else "FAIL ") + f"allows {name}")
        ok &= not res
    print("self-test", "passed" if ok else "FAILED")
    return 0 if ok else 1


if __name__ == "__main__":
    if "--self-test" in sys.argv:
        sys.exit(self_test())
    audit()
    order = {"CRIT": 0, "FAIL": 1, "WARN": 2}
    for sev, where, msg in sorted(findings, key=lambda f: order[f[0]]):
        print(f"{sev:4}  {where}  {msg}")
    hard = [f for f in findings if f[0] != "WARN"]
    print(f"\n{REPO}: {len(hard)} finding(s), {len(findings) - len(hard)} warning(s)")
    sys.exit(1 if hard else 0)
