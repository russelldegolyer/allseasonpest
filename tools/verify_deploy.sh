#!/bin/bash
# Live check after a deploy: does the host actually serve what the config promises?
#   bash tools/verify_deploy.sh                      # checks the website and the bugRoots portal
#   bash tools/verify_deploy.sh https://some.host    # just that one
# Exit 0 = all pass, 1 = a failure, 2 = a site didn't answer.
set -u
fails=0; unreach=0
pass() { printf '  PASS  %s\n' "$1"; }
fail() { printf '  FAIL  %s\n' "$1"; fails=$((fails+1)); }
crit() { printf '  CRIT  %s\n' "$1"; fails=$((fails+1)); }
code() { curl -s -o /dev/null -m 20 -w '%{http_code}' "$1"; }
headers() { curl -s -D - -o /dev/null -m 20 "$1" | tr -d '\r' | tr 'A-Z' 'a-z'; }
has() { grep -q "^$1:" <<<"$H"; }

check_headers() { # $1 = url, $2 = where the script CSP lives (header|meta)
  H=$(headers "$1")
  for h in strict-transport-security x-content-type-options x-frame-options referrer-policy permissions-policy cross-origin-opener-policy; do
    has "$h" && pass "$h" || fail "$h missing on $1"
  done
  csp=$(grep '^content-security-policy:' <<<"$H")
  [ -n "$csp" ] && pass "CSP header present" || fail "no CSP header on $1"
  grep -q "frame-ancestors 'none'" <<<"$csp" && pass "frame-ancestors 'none'" || fail "frame-ancestors not 'none' on $1"
  if [ "$2" = meta ]; then
    page=$(curl -s -m 20 "$1")
    meta=$(grep -o 'http-equiv="Content-Security-Policy" content="[^"]*' <<<"$page")
    [ -n "$meta" ] && pass "page CSP present" || crit "page CSP missing on $1"
    csp="$meta"
  fi
  script=$(grep -o "script-src[^;]*" <<<"$csp")
  grep -q "unsafe-inline\|unsafe-eval" <<<"$script" && crit "script-src allows unsafe code on $1" || pass "script-src has no unsafe-inline/unsafe-eval"
  grep -q "^access-control-allow-origin: \*" <<<"$H" && fail "Access-Control-Allow-Origin: * on $1" || pass "no wildcard CORS on the page"
}

site() {
  local B=${1%/}
  echo "== $B"
  c=$(code "$B/")
  if [ "$c" = 000 ]; then echo "  UNREACHABLE  $B did not answer (not a leak; check the connection or the host)"; unreach=1; return; fi
  case "$B" in
  *://www.allseasonpestllc.com)
    for p in / /services /about /contact /privacy /spider-control /ant-control /rodent-control /wasp-control /tick-and-flea-control /german-roach-control /lake-city /brookland /paragould /bono /demo; do
      [ "$(code "$B$p")" = 200 ] && pass "$p 200" || fail "$p returned $(code "$B$p")"
    done
    for p in /README.md /_build/pages.py /_build/data.py /_demo/demo.js /tools/audit_security.py /tools/verify_deploy.sh /.git/config /.vercelignore /.githooks/pre-push; do
      c=$(code "$B$p"); [ "$c" = 404 ] && pass "private $p 404" || crit "private $p returned $c (should be 404)"
    done
    c=$(code "$B/no-such-page-$$"); [ "$c" = 404 ] && pass "unknown path 404" || fail "unknown path returned $c (soft 404?)"
    # the HSTS preload list wants http to go to https on the same name first, then on to www
    loc=$(curl -s -o /dev/null -m 20 -w '%{http_code} %{redirect_url}' http://allseasonpestllc.com)
    grep -qE '^30[178] https://allseasonpestllc\.com/?' <<<"$loc" && pass "http://allseasonpestllc.com redirects to https" || fail "http://allseasonpestllc.com gave $loc"
    for u in https://allseasonpestllc.com http://www.allseasonpestllc.com; do
      loc=$(curl -s -o /dev/null -m 20 -w '%{http_code} %{redirect_url}' "$u")
      grep -qE '^30[178] https://www\.allseasonpestllc\.com/?' <<<"$loc" && pass "$u redirects to https://www" || fail "$u gave $loc"
    done
    c=$(curl -s -o /dev/null -m 20 -w '%{http_code}' "$B/tour"); [ "$c" = 308 ] || [ "$c" = 301 ] && pass "/tour redirects" || fail "/tour returned $c"
    for a in /favicon.ico /robots.txt /sitemap.xml /img/logo.svg /apple-touch-icon.png; do
      [ "$(code "$B$a")" = 200 ] && pass "$a 200" || fail "$a missing"
    done
    css=$(curl -s -m 20 "$B/" | grep -o '/css/site.min.css?v=[^"]*' | head -1)
    cc=$(curl -s -D - -o /dev/null -m 20 "$B$css" | tr -d '\r' | grep -i '^cache-control:')
    grep -qi immutable <<<"$cc" && grep -q 'v=' <<<"$css" && pass "CSS cached for good, with a version in its address" || fail "CSS caching: $cc"
    hc=$(headers "$B/" | grep '^cache-control:')
    grep -q immutable <<<"$hc" && fail "HTML is cached immutable" || pass "HTML not cached immutable"
    check_headers "$B/" header ;;
  *://app.allseasonpestllc.com)
    for p in /README.md /CLAUDE.md /build.mjs /src/live/live.js /db/live_schema.sql /tools/deploy_vercel.sh /.git/config /setup/SETUP.md; do
      c=$(code "$B$p"); [ "$c" = 404 ] && pass "private $p 404" || crit "private $p returned $c (should be 404)"
    done
    [ "$(code "$B/setup-keys.html")" = 200 ] && pass "/setup-keys.html 200" || fail "/setup-keys.html missing"
    k=$(curl -s -m 20 "$B/setup-keys.html" | grep -c 'http-equiv="Content-Security-Policy"')
    [ "$k" -ge 1 ] && pass "key maker has its own CSP" || crit "key maker page has no CSP"
    check_headers "$B/" meta ;;
  *) check_headers "$B/" header ;;
  esac
}

if [ $# -gt 0 ]; then for u in "$@"; do site "$u"; done
else site https://www.allseasonpestllc.com; site https://app.allseasonpestllc.com; fi
echo
if [ $unreach = 1 ] && [ $fails = 0 ]; then echo "unreachable"; exit 2; fi
[ $fails = 0 ] && { echo "all checks passed"; exit 0; } || { echo "$fails failure(s)"; exit 1; }
