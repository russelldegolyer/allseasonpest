#!/usr/bin/env python3
"""css/site.css -> css/site.min.css.

1. Strip comments and spacing.
2. Drop a declaration that a LATER rule with the exact same selector, in the exact same
   @media/@supports context, overrides for the same property (the layered grid passes
   left many of these). Never touches: declarations inside the same rule (fallback pairs),
   values that later ones may not support everywhere (svh/dvh/cq units, env(), color-mix…),
   !important that a later non-important one can't override, @keyframes / @font-face.

_demo/build.py uses strip() (step 1 only) for the demo's own styles.
"""
import os, re, sys, pathlib

RISKY = re.compile(r'svh|dvh|lvh|cq[whib]|env\(|color-mix|-webkit-|-moz-|@supports', re.I)

def strip(s):
    # remove comments first, scanning so quotes inside comments (it's) and /* inside strings are handled
    out, i, n = [], 0, len(s)
    while i < n:
        c = s[i]
        if c == '/' and s.startswith('/*', i):
            j = s.find('*/', i + 2); i = n if j < 0 else j + 2; out.append(' '); continue
        if c in '"\'':
            j = i + 1
            while j < n and s[j] != c:
                j += 2 if s[j] == '\\' else 1
            out.append('\0' + s[i:j + 1] + '\0'); i = j + 1; continue
        out.append(c); i += 1
    parts = ''.join(out).split('\0')
    for k in range(0, len(parts), 2):
        t = re.sub(r'\s+', ' ', parts[k])
        t = re.sub(r'\s*([{};,>~])\s*', r'\1', t)
        t = re.sub(r'\s*:\s*(?=[^{}]*;)', ':', t)
        parts[k] = t
    return ''.join(parts).replace(';}', '}').strip()

def parse(s, i=0):
    """returns list of nodes: ('rule', sel, [decls]) or ('at', prelude, children|raw)"""
    out = []
    while i < len(s):
        if s[i] == '}':
            return out, i + 1
        j = s.find('{', i)
        if j < 0:
            break
        pre = s[i:j].strip()
        if pre.startswith('@media') or pre.startswith('@supports') or pre.startswith('@layer') or pre.startswith('@container'):
            kids, i = parse(s, j + 1)
            out.append(['at', pre, kids])
        elif pre.startswith('@'):
            depth, k = 1, j + 1
            while depth:
                if s[k] == '{': depth += 1
                elif s[k] == '}': depth -= 1
                k += 1
            out.append(['raw', pre, s[j + 1:k - 1]])
            i = k
        else:
            k = s.find('}', j)
            body = s[j + 1:k]
            decls = [d for d in re.split(r';(?![^(]*\))', body) if d.strip()]
            out.append(['rule', pre, decls])
            i = k + 1
    return out, i

def dedupe(nodes, ctx=''):
    # later-wins map, walk backwards
    seen = {}
    def walk(nodes, ctx):
        for n in reversed(nodes):
            if n[0] == 'at':
                walk(n[2], ctx + '|' + n[1])
            elif n[0] == 'rule':
                keep = []
                local = set()
                for d in reversed(n[2]):
                    prop, _, val = d.partition(':')
                    prop = prop.strip().lower()
                    imp = '!important' in val
                    key = (ctx, n[1], prop)
                    later = seen.get(key)
                    if later is not None and prop not in local and not RISKY.search(val) and not RISKY.search(later[1]) and (later[0] or not imp) and not prop.startswith('--'):
                        continue           # overridden by a later identical rule
                    keep.append(d)
                    local.add(prop)
                    if key not in seen:
                        seen[key] = (imp, val)
                n[2] = list(reversed(keep))
    walk(nodes, ctx)

def emit(nodes):
    o = []
    for n in nodes:
        if n[0] == 'at':
            inner = emit(n[2])
            if inner: o.append(n[1] + '{' + inner + '}')
        elif n[0] == 'raw':
            o.append(n[1] + '{' + n[2] + '}')
        elif n[2]:
            o.append(n[1] + '{' + ';'.join(n[2]) + '}')
    return ''.join(o)

if __name__ == "__main__":
    src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'css/site.css')
    out = src.with_name(src.stem + '.min.css')
    s = strip(src.read_text())
    nodes, _ = parse(s)
    if not os.environ.get("NODEDUPE"): dedupe(nodes)
    out.write_text(emit(nodes) + '\n')
    print(out.name, src.stat().st_size, '->', out.stat().st_size)
