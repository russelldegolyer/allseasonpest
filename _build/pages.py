
# =====================================================================
# Templates (clean rebuild). Content comes from the data above.
# =====================================================================
CSS_V = "20261231e"
JS_V = "41"

I["chev"] = svg('<path d="m9 6 6 6-6 6"/>')
SVC_BY_ID = {x["id"]: x for x in SERVICES}


PHOTOS = os.path.join(OUT, "img", "photos")


def pic(name, alt, sizes, widths, w, h, lazy=True, cls="", extra=""):
    srcset = ", ".join(f"/img/photos/{name}-{x}.webp {x}w" for x in widths)
    load = ' loading="lazy" decoding="async"' if lazy else ' fetchpriority="high"'
    c = f' class="{cls}"' if cls else ""
    img = (f'<img{c} src="/img/photos/{name}-{widths[-1]}.webp" srcset="{srcset}" sizes="{sizes}" '
           f'alt="{alt}" width="{w}" height="{h}"{load}{extra}>')
    # Smaller AVIF copies for browsers that support them; WebP stays as the fallback
    if all(os.path.exists(os.path.join(PHOTOS, f"{name}-{x}.avif")) for x in widths):
        av = ", ".join(f"/img/photos/{name}-{x}.avif {x}w" for x in widths)
        return f'<picture><source type="image/avif" srcset="{av}" sizes="{sizes}">{img}</picture>'
    return img


def chips_from(html):
    """Turn a plain <ul><li> list from the data into chip markup."""
    import re as _re
    items = _re.findall(r"<li>(.*?)</li>", html, _re.S)
    if not items: return html
    keep = ("German", "<")
    items = [items[0]] + [it if it.startswith(keep) else it[:1].lower() + it[1:] for it in items[1:]]
    if len(items) == 1: return items[0]
    return ", ".join(items[:-1]) + " and " + items[-1] + "."


def head(title, desc, path, preload_hero=False):
    url = SITE + path
    og = {"/": "home", "/404": "home", "/privacy": "home", "/products": "home"}.get(path, path.strip("/"))
    og_alt = f"{title.split(' | ')[0]}. All Season Pest Control, Jonesboro, Arkansas. Text 870-919-7114."
    ld = f'\n  <script type="application/ld+json">{json.dumps(LD)}</script>\n  <script type="application/ld+json">{json.dumps(FAQ_LD)}</script>' if path == "/" else ""
    sp = next((x for x in SPAGES if "/" + x["slug"] == path), None)
    if sp:  # service pages: tell search engines which service this is, who provides it, and where it sits in the site
        name = title.split(" | ")[0].split(" in Jonesboro")[0]
        town = sp.get("town")
        svc = {"@context": "https://schema.org", "@graph": [
            {"@type": "Service", "name": name, "serviceType": name, "url": url, "description": desc,
             "provider": {"@id": SITE + "/#business"},
             "areaServed": [{"@type": "City", "name": f"{town}, AR", "containedInPlace": {"@type": "AdministrativeArea", "name": f"{sp['county']}, AR"}}] if town else [{"@type": "City", "name": "Jonesboro, AR"}, {"@type": "City", "name": "Lake City, AR"}, {"@type": "City", "name": "Brookland, AR"}, {"@type": "City", "name": "Paragould, AR"}, {"@type": "City", "name": "Bono, AR"}]},
            {"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
                ] + ([] if town else [{"@type": "ListItem", "position": 2, "name": "Services", "item": SITE + "/services"}]) + [
                {"@type": "ListItem", "position": 2 if town else 3, "name": name, "item": url}]}]}
        if sp.get("faq"):
            svc["@graph"].append({"@type": "FAQPage", "mainEntity": [
                {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": _re2.sub(r"<[^>]+>", "", a)}} for q, a in sp["faq"]]})
        ld = f'\n  <script type="application/ld+json">{json.dumps(svc)}</script>'
    # About, Contact, Services: say what kind of page it is and point at the business, with a breadcrumb
    kind = {"/about": "AboutPage", "/contact": "ContactPage", "/services": "CollectionPage"}.get(path)
    if kind:
        pg = {"@context": "https://schema.org", "@graph": [
            {"@type": kind, "name": title.split(" | ")[0], "url": url, "description": desc, "about": {"@id": SITE + "/#business"}, "isPartOf": {"@type": "WebSite", "name": "All Season Pest Control", "url": SITE + "/"}},
            {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"}, {"@type": "ListItem", "position": 2, "name": title.split(" | ")[0], "item": url}]}]}
        if kind == "CollectionPage":
            pg["@graph"][0]["hasPart"] = [{"@type": "Service", "name": x["name"], "url": SITE + SVC_URL.get(x["id"], "/services#" + x["id"])} for x in SERVICES]
        if kind == "ContactPage":
            pg["@graph"][0]["mainEntity"] = {"@id": SITE + "/#business"}
        ld = f'\n  <script type="application/ld+json">{json.dumps(pg)}</script>'
    canon = {"/404": '<meta name="robots" content="noindex">',
             "/products": '<meta name="robots" content="noindex, nofollow">'}.get(path, f'<link rel="canonical" href="{url}">')
    pre = ""
    if preload_hero:
        pre = ('\n  <link rel="preload" as="image" type="image/avif" imagesrcset="/img/photos/spray-480.avif 480w, /img/photos/spray-700.avif 700w, '
               '/img/photos/spray-900.avif 900w, /img/photos/spray-1100.avif 1100w" imagesizes="(max-width: 899px) 85vw, 52vw" fetchpriority="high">')
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  {canon}
  <meta name="theme-color" content="#141414">
  <meta name="color-scheme" content="dark">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="All Season Pest Control">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{SITE}/img/og/{og}.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="{og_alt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="{SITE}/img/og/{og}.jpg">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" href="/img/icon-192.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>{pre}
  <link rel="stylesheet" href="/css/site.min.css?v={CSS_V}">
  <script>document.documentElement.classList.add("js")</script>{ld}
</head>
<body class="satin">
"""


def header(path):
    # on a town page the "Serving" pill shows that town and holds still; everywhere else it cycles through the towns
    here = next((x["town"] for x in SPAGES if x.get("town") and "/" + x["slug"] == path), None)
    loc = f'<span class="locs-w" data-still>{here}</span>' if here else '<span class="locs-w">Jonesboro</span>'
    # the 3D demo has its own controls in that spot, so no "Serving" pill there
    locs = "" if path == "/demo" else f'''<p class="locs"><span class="vh">Serving Jonesboro, Lake City, Brookland, Paragould and Bono</span>
        <span class="locs-t" aria-hidden="true"><span class="locs-k">Serving</span><span class="locs-v">{loc}</span></span>
      </p>'''
    links = "\n".join(
        f'        <a class="nav-link" href="{h}"{" aria-current=\"page\"" if h == path else ""}>{n}</a>' for h, n in NAV)
    return f"""  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">{I['menu']}</button>
      <nav class="nav" id="site-nav" aria-label="Main">
{links}
        <a class="btn btn-primary btn-sm nav-cta" href="{SMS}">Text to book {I['sms']}</a>
        <a class="login-top" href="{LOGIN}"><span>Log in</span>{I['next']}</a>
        <div class="nav-more">
          <p class="label">Services</p>
          <ul class="chips">{"".join(f'<li><a class="chip" href="{h}">{n}</a></li>' for h, n in [("/services#general-pest", "General pest"), ("/spider-control", "Spiders"), ("/ant-control", "Ants"), ("/rodent-control", "Rodents"), ("/wasp-control", "Wasps"), ("/tick-and-flea-control", "Ticks &amp; fleas"), ("/german-roach-control", "German roaches")])}</ul>
          <a class="swipe-go swipe-red" href="{LOGIN}" aria-label="Log in to bugRoots"><span class="slide-text">Slide to log in</span><span class="slide-knob" aria-hidden="true">{I['next']}</span></a>
        </div>
      </nav>
      {locs}
      <a class="brand" href="/" aria-label="All Season Pest Control, home">
        <img src="/img/logo.svg" alt="All Season Pest Control" width="2288" height="980">
      </a>
    </div>
  </header>
"""


def closing():
    return f"""  <section class="closing" aria-labelledby="cta-title">
    <div class="closing-card plain">
      <div class="closing-body">
        <div class="closing-head">
          <h2 class="label" id="cta-title">Seeing bugs? Text us.</h2>
          <a class="closing-number" href="{SMS}" aria-label="Text {PHONE_DISPLAY}">{PHONE_DISPLAY}</a>
        </div>
        <p class="closing-text"><span class="lit">We’re a mobile service, so we come to you in Jonesboro, Lake City and nearby. Send your address and what you’re seeing. A photo helps.</span></p>
        <div class="btn-row closing-btns">
          <a class="btn btn-primary" href="{SMS}">Text to book {I['sms']}</a>
          <a class="btn" href="/request">Request service {I['next']}</a>
        </div>
        <ul class="assure" aria-label="What you get">
          <li>Unlimited free re-services</li>
          <li>General pest every two months</li>
        </ul>
      </div>
    </div>
  </section>
"""


def footer():
    items = [(SVC_URL[s["id"]], s["short"]) for s in SERVICES] + [("/spider-control", "Spiders"), ("/ant-control", "Ants")]
    svc = "\n".join(f'            <li><a href="{h}">{n}</a></li>' for h, n in items)
    co = "\n".join(f'            <li><a href="{h}">{n}</a></li>' for h, n in [("/demo", "3D Demo"), ("/about", "About Us"), ("/contact", "Contact"), (LOGIN, "Log in")])
    areas = "\n".join(f'            <li><a href="{h}">{n}</a></li>' for h, n in [("/", "Jonesboro"), ("/lake-city", "Lake City"), ("/brookland", "Brookland"), ("/paragould", "Paragould"), ("/bono", "Bono")])
    return f"""  <footer class="site-footer">
    <div class="wrap">
      <div class="ft-grid">
        <div class="ft-brand-col">
          <a class="ft-brand" href="/" aria-label="All Season Pest Control, home"><img src="/img/logo.svg" alt="All Season Pest Control" width="2288" height="980" loading="lazy"></a>
          <p class="ft-tag">Mobile pest control for homes in Jonesboro, Lake City and the surrounding area.</p>
        </div>
        <nav class="ft-col" aria-label="Services">
          <h2 class="label">Services</h2>
          <ul>
{svc}
          </ul>
        </nav>
        <nav class="ft-col" aria-label="Company">
          <h2 class="label">Company</h2>
          <ul>
{co}
          </ul>
        </nav>
        <nav class="ft-col" aria-label="Areas we serve">
          <h2 class="label">Areas</h2>
          <ul>
{areas}
          </ul>
        </nav>
        <div class="ft-col ft-book">
          <h2 class="label">Book service</h2>
          <ul>
            <li><a href="{SMS}">Text {PHONE_DISPLAY}</a></li>
            <li><a href="{MAILTO}">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div class="ft-bottom">
        <span>&copy; <span data-year>2026</span> All Season Pest Control LLC</span>
        <span>Jonesboro, Arkansas. <a href="/privacy">Privacy</a></span>
      </div>
    </div>
  </footer>

  <nav class="mobile-bar" aria-label="Book service">
    <a class="mb-mail" href="{MAILTO}">{I['mail']} Email</a>
    <a class="mb-text" href="{SMS}">{I['sms']} Text</a>
  </nav>

  <script src="/js/site.js?v={JS_V}" defer></script>
</body>
</html>
"""


def big_h1(t):
    # the big italic headline: "&" for "and", and "in Jonesboro" kept together so no short word sits alone on a line
    return t.replace(" and ", " &amp; ").replace(" in Jonesboro", " in&nbsp;Jonesboro")


def page(path, title, desc, body, cta="plain", preload_hero=False):
    end = closing() if cta == "plain" else ""
    return (head(title, desc, path, preload_hero) + header(path)
            + '\n  <main id="main">\n' + body + "  </main>\n\n" + end + footer())


def carousel(cid, label, slides, cls):
    return f"""        <div class="carousel {cls}" data-carousel>
          <div class="car-track" id="{cid}" tabindex="0" aria-label="{label}">
{slides}
          </div>
          <div class="car-nav">
            <button class="car-btn" type="button" data-dir="-1" aria-controls="{cid}" aria-label="Previous">{I['prev']}</button>
            <button class="car-btn" type="button" data-dir="1" aria-controls="{cid}" aria-label="Next">{I['next']}</button>
          </div>
        </div>"""


def facts_html(facts):
    return "\n".join(
        f'              <div class="fact"><dt class="label">{k}</dt><dd>{chips_from(v)}</dd></div>' for k, v in facts)


# ======================= FAQ (homepage) =======================
FAQ = [
 ("How much does pest control cost in Jonesboro?", "Most of our services run $60 to $200, depending on your home and what we’re treating. Text us your address and we’ll give you an exact price."),
 ("How often do you come out?", "General pest service is every two months. German roach treatment is monthly until they’re gone."),
 ("What if the bugs come back between visits?", "Text us and we come back out at no charge. Re-services are unlimited."),
 ("Do you have to come inside my home?", "No. We treat the foundation, the eaves and the yard from outside. Interior and garage treatment is available if you want it. German roaches are the exception, since they live indoors."),
 ("Which towns do you serve?", 'Jonesboro, <a href="/lake-city">Lake City</a>, <a href="/brookland">Brookland</a>, <a href="/paragould">Paragould</a>, <a href="/bono">Bono</a> and the surrounding area. If you’re close by and not sure, just ask.'),
 ("Do you treat termites, bed bugs or mosquitoes?", "Those are outside what we do. We focus on everyday pests, rodents, wasps, ticks and fleas, and German roaches. For termites, bed bugs, mosquitoes, weed control or wildlife, a specialist is your best bet."),
 ("How do I book?", f'Text {PHONE_DISPLAY} or email {EMAIL} with your address and what you’re seeing. A photo helps.'),
]
import re as _re2
FAQ_LD = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": _re2.sub(r"<[^>]+>", "", a)}} for q, a in FAQ]}
def faq_block(items, title="Common questions"):
    return f"""    <section class="section" aria-labelledby="faq-title">
      <div class="wrap faq-wrap">
        <div class="section-head">
          <h2 class="h2" id="faq-title">{title}</h2>
        </div>
        <div class="faq">
""" + "\n".join(f'          <details class="faq-item"><summary><h3>{q}</h3><span class="faq-plus" aria-hidden="true"></span></summary><p>{a}</p></details>' for q, a in items) + """
        </div>
      </div>
    </section>
"""


faq_html = faq_block(FAQ)

# ======================= HOME =======================
# The season card ("What's out right now"): a wheel of season names over a ruler of the year, then one panel
# per season. Classes are yr-*; js/site.js turns the wheel, lights the ruler and draws the season air.
_START_O = {"winter": 0, "spring": 1, "summer": 2, "fall": -1}


def _tail(t):
    """Keep the last three words together so the paragraph never ends on a short line."""
    w = t.split(" ")
    return t if len(w) < 6 else " ".join(w[:-3]) + " " + "\u00a0".join(w[-3:])


def _head_tail(t):
    """Headlines: the last two words together (three from six words up), so no word sits alone on line two
    and the line break falls between phrases ("Spiders take over / the garage.")."""
    w = t.split(" ")
    n = 3 if len(w) >= 6 else 2
    return t if len(w) < 4 else " ".join(w[:-n]) + " " + "\u00a0".join(w[-n:])

season_tabs = "\n".join(
    f'            <button class="yr-tab" type="button" role="tab" id="tab-{k}" aria-controls="season-{k}" '
    f'aria-selected="{"true" if k == "winter" else "false"}" data-season="{k}" data-o="{_START_O[k]}">'
    f'<span class="yr-name">{n}</span><span class="vh">, {MONTHS[ms[0]]} to {MONTHS[ms[-1]]}</span></button>'
    for k, n, ms, *_ in SEASONS)

PEST_URL = {"spiders": "/spider-control", "mice": "/rodent-control", "rats": "/rodent-control",
            "german roaches": "/german-roach-control", "ants": "/ant-control", "wasps": "/wasp-control", "ticks": "/tick-and-flea-control",
            "ticks & fleas": "/tick-and-flea-control", "crickets": "/services#general-pest", "millipedes": "/services#general-pest"}
# "Most active" is a 2x2 grid of tiles, each with a studio picture of the pest (img/pests, made by tools/pest_tiles.py)
PEST_IMG = {"spiders": "spider", "mice": "mouse", "rats": "rat", "german roaches": "roach", "ants": "ant", "wasps": "wasp",
            "ticks": "tick", "ticks & fleas": "tick-flea", "crickets": "cricket", "millipedes": "millipede"}
PEST_SIZES = "(min-width: 1280px) 208px, (min-width: 900px) 176px, (min-width: 560px) calc(50vw - 72px), calc(50vw - 36px)"


def pest_pic(name):
    src = lambda ext: ", ".join(f"/img/pests/{name}-{w}.{ext} {w}w" for w in (360, 640))
    return (f'<picture><source type="image/avif" srcset="{src("avif")}" sizes="{PEST_SIZES}">'
            f'<img src="/img/pests/{name}-360.webp" srcset="{src("webp")}" sizes="{PEST_SIZES}" alt="" width="360" height="240" '
            f'loading="lazy" decoding="async"></picture>')


def pest_row(x):
    k = x.lower()
    name = (x[0].upper() + x[1:]).replace("&", "&amp;")
    return f'<li><a href="{PEST_URL[k]}">{pest_pic(PEST_IMG[k])}<span>{name}</span>{I["next"]}</a></li>'


season_panels = "\n".join(f"""          <div class="yr-panel" role="tabpanel" id="season-{k}" aria-labelledby="tab-{k}" tabindex="0"{"" if k == "winter" else " hidden"}>
            <div class="yr-main">
              <h3 class="yr-head">{_head_tail(headline)}</h3>
              <p class="yr-text">{_tail(text)}</p>
              <div class="yr-do"><p class="label">What we focus on</p><p>{_tail(do)}</p></div>
              <div class="yr-ask"><p>Seeing these<span class="yr-long"> at your place</span>?</p><a class="btn btn-sm" href="{SMS}">Text us a photo {I['sms']}</a></div>
            </div>
            <div class="yr-side">
              <p class="label">Most active</p>
              <ul class="yr-pests">{"".join(pest_row(x) for x in pests.split(", "))}</ul>
            </div>
          </div>""" for k, n, ms, headline, text, pests, do in SEASONS)

SEASON_OF = {m: k for k, n, ms, *_ in SEASONS for m in ms}
year_strip = ('          <div class="yr-rule" aria-hidden="true">'
              + "".join(f'<span class="yr-m" data-m="{m}" data-s="{SEASON_OF[m]}"><i></i><b>{MONTHS[m]}</b></span>' for m in range(12))
              + '<span class="yr-now" hidden><b>Now</b></span></div>')

rows = "\n".join(f"""          <li><a href="{SVC_URL[s['id']]}">
            <span class="row-name">{s['name']}</span>
            <span class="row-desc">{s['line']}</span>
            <span class="label row-tag">{s['roster_tag']}</span>
            <span class="go" aria-hidden="true">{I['next']}</span>
          </a></li>""" for s in SERVICES)

shots = "\n".join(f"""            <figure class="slide shot">
              {pic(n, alt, "(max-width: 700px) 78vw, 380px", [420, 720], 720, 720, extra=' fetchpriority="low"')}
              <figcaption><strong>{t}</strong></figcaption>
            </figure>""" for n, t, where, alt in SPECIMENS)

reviews = "\n".join(f"""            <figure class="slide review">
              <span class="stars" aria-label="5 out of 5 stars">★★★★★</span>
              <blockquote>“{t}”</blockquote>
              <figcaption>{n}</figcaption>
            </figure>""" for n, t in REVIEWS)

hero_lines = "".join(f'<span class="line" style="--i:{i}"><span>{w}</span></span>' for i, w in enumerate(["Unlimited", "free", "re-services."]))

home = f"""    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-media">
        {pic("spray", "All Season technician spraying along the brick foundation of a home", "(max-width: 899px) 85vw, 52vw", [480, 700, 900, 1100], 1100, 1344, lazy=False)}
      </div>
      <div class="hero-body">
        <h1 class="hero-title" id="hero-title">{hero_lines}</h1>
        <p class="lead">Mobile pest service for homes in Jonesboro, Lake City and the surrounding area. We treat the foundation, the eaves and the full yard. <a href="/demo">See how, in 3D</a>.</p>
        <div class="btn-row hero-btns">
          <a class="btn btn-primary" href="{SMS}">Text {PHONE_DISPLAY} {I['sms']}</a>
          <a class="btn" href="/request">Request service {I['next']}</a>
        </div>
        <p class="hero-rating"><a href="{GOOGLE}"><span class="stars" aria-hidden="true">★★★★★</span> 5.0 on Google, 9 reviews</a></p>
      </div>
    </section>

    <section class="section" id="seasons" aria-labelledby="seasons-title">
      <div class="wrap">
        <div class="section-head">
          <h2 class="h2" id="seasons-title">What’s out right now</h2>
        </div>
        <div class="yr" data-season="winter">
          <div class="yr-sky" aria-hidden="true"><i data-s="winter"></i><i data-s="spring"></i><i data-s="summer"></i><i data-s="fall"></i></div>
          <div class="yr-top">
            <div class="yr-wheel" role="tablist" aria-label="Seasons">
{season_tabs}
            </div>
{year_strip}
          </div>
{season_panels}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="services-title">
      <div class="wrap">
        <div class="section-head">
          <h2 class="h2" id="services-title">What we treat</h2>
        </div>
        <ul class="svc-rows">
{rows}
        </ul>
        <div class="price">
          <p class="price-fig">$60–$200</p>
          <p class="price-text"><span class="lit">Most services fall in this range, depending on your home and what we’re treating. Text us your address for an exact price.</span></p>
        </div>
        <p class="not-treat"><span class="label">What we don’t treat</span>Termites, bed bugs, mosquitoes, weed control, and wildlife like moles, snakes, skunks and squirrels.</p>
      </div>
    </section>

    <section class="section" aria-labelledby="field-title">
      <div class="wrap">
        <div class="section-head">
          <h2 class="h2" id="field-title">Found on the job</h2>
          <p class="lead">Photos from our jobs. Not sure what you have? Text us a picture.</p>
        </div>
{carousel("field-track", "Photos from our jobs", shots, "car-photos")}
      </div>
    </section>

    <section class="section" aria-labelledby="reviews-title">
      <div class="wrap">
        <div class="section-head">
          <h2 class="h2" id="reviews-title">5.0 on Google</h2>
          <p class="lead">All 9 of our Google reviews are 5 stars.</p>
          <a class="btn btn-sm head-btn" href="{GOOGLE}">Read them on Google {I['next']}</a>
        </div>
{carousel("review-track", "Customer reviews", reviews, "car-reviews")}
      </div>
    </section>
{faq_html}
"""

# ======================= SERVICES =======================


def svc_article(s, aid=None, name=None, intro=None, facts=None, link=True, tag=None):
    aid = aid or s["id"]
    link_html = ""
    if link:
        href = "/spider-control" if s["id"] == "general-pest" else SVC_URL[s["id"]]
        text = "Spider control in Jonesboro" if s["id"] == "general-pest" else s["name"] + " in Jonesboro"
        link_html = f'\n            <p class="svc-link"><a class="swipe-go" href="{href}"><span class="slide-text">{text}</span><span class="slide-knob" aria-hidden="true">{I["next"]}</span></a></p>'
    return f"""        <article class="svc" id="{aid}" aria-labelledby="{aid}-title">
          <div class="svc-head">
            <h2 class="svc-name" id="{aid}-title">{name or s['name']}</h2>
            <p class="label">{tag or s['tag']}</p>
          </div>
          <div class="svc-body">
            <p class="svc-intro"><span class="lit">{intro or s['intro']}</span></p>
            <dl class="facts">
{facts_html(facts or s['facts'])}
            </dl>{link_html}
          </div>
        </article>"""


services = f"""    <section class="page-hero has-photo deep" aria-labelledby="page-title">
      <div class="hero-media">
        {pic("truck-woods", "All Season Pest Control truck with its tailgate down and spray gear in the bed, on a wooded road near Jonesboro", "(max-width: 899px) 100vw, 48vw", [1012], 1012, 800, lazy=False)}
      </div>
      <div class="page-hero-body">
        <h1 class="h1" id="page-title">What we treat</h1>
        <p class="lead">What each service covers, how it’s done and what isn’t included. Services run $60 to $200, depending on your home and what we’re treating.</p>
        <p class="not-treat"><span class="label">What we don’t treat</span>Termites, bed bugs, mosquitoes, weed control, and wildlife like moles, snakes, skunks and squirrels.</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
{chr(10).join(svc_article(s) for s in SERVICES)}
      </div>
    </section>
"""

# ======================= ABOUT =======================
about = f"""    <section class="page-hero plain about-hero" aria-labelledby="page-title">
      <div class="page-hero-body">
        <div class="about-intro">
          <h1 class="h1" id="page-title">Local and easy to deal with</h1>
          <p class="lead">All Season Pest Control is a small pest control company based in Jonesboro, Arkansas.</p>
        </div>
        <dl class="stats" aria-label="At a glance">
          <div class="stat"><dd>5.0</dd><dt>on Google, from 9 reviews</dt></div>
          <div class="stat"><dd>$60–$200</dd><dt>for most services</dt></div>
          <div class="stat"><dd>Unlimited</dd><dt>free re-services between visits</dt></div>
        </dl>
      </div>
    </section>

    <section class="section" aria-labelledby="work-title">
      <div class="wrap how">
        <h2 class="h2" id="work-title">How we work</h2>
        <p class="statement" data-lit><span class="lit">We come to your home, treat it the right way, and keep pest pressure low with a plan that makes sense for the house and the time of year. No recycled corporate scripts and no&nbsp;surprise&nbsp;billing.</span></p>
        <ul class="checklist">
          <li><strong>Outside first</strong><span>Stopping pests at the foundation and eaves before they get in, instead of a rushed spray-and-go visit.</span></li>
          <li><strong>Recurring service that builds</strong><span>Protection that holds up over time, not just the day of the visit.</span></li>
          <li><strong>Free re-services</strong><span>If pests come back between visits, we come back. Unlimited.</span></li>
          <li><strong>Clear communication</strong><span>What we treated, why, and what to expect next.</span></li>
        </ul>
      </div>
    </section>

    <section class="section" aria-labelledby="team-title">
      <div class="wrap">
        <div class="section-head">
          <h2 class="h2" id="team-title">Who you’ll deal with</h2>
          <p class="lead">You’ll always know who you’re talking to.</p>
        </div>
        <ul class="roster team">
          <li class="person person-field">
            <div class="person-top">
              <span class="avatar" aria-hidden="true"><span>R</span><i class="avatar-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg></i></span>
              <div class="person-id"><h3 class="roster-name">Russell</h3><p class="label">Technician</p></div>
            </div>
            <p class="roster-text">Russell does the treatments and is the one you’ll see at your home. He’s a licensed pesticide applicator in Arkansas.</p>
          </li>
          <li class="person person-desk">
            <div class="person-top">
              <span class="avatar" aria-hidden="true"><span>Z</span><i class="avatar-badge">{I['sms']}</i></span>
              <div class="person-id"><h3 class="roster-name">Zamir</h3><p class="label">Customer support</p></div>
            </div>
            <p class="roster-text">Zamir handles scheduling and questions. When you text or email us, he’s usually the one getting back to you.</p>
          </li>
        </ul>
      </div>
    </section>

    <div class="photo-strip">
      <figure class="still">{pic("truck-woods", "All Season Pest Control truck on a wooded road near Jonesboro", "(max-width: 700px) 100vw, 33vw", [1012], 1012, 800)}</figure>
      <figure class="still">{pic("web-brush", "Web brush on a long pole used to clear spider webs from eaves", "(max-width: 700px) 50vw, 33vw", [640, 1012], 1012, 1400, extra=' style="object-position: 50% 30%"')}</figure>
      <figure class="still">{pic("truck-day", "All Season Pest Control truck on a service call in Northeast Arkansas", "(max-width: 700px) 50vw, 33vw", [1012], 1012, 750)}</figure>
    </div>
"""

# ======================= CONTACT =======================
contact = f"""    <section class="page-hero plain" aria-labelledby="page-title">
      <div class="page-hero-body">
        <h1 class="h1" id="page-title">Book service</h1>
        <p class="lead">Fill out the request form, or text or email us. We’ll get back to you to set a time.</p>
        <p class="req-link"><a class="swipe-go" href="/request"><span class="slide-text">Slide to request service</span><span class="slide-knob" aria-hidden="true">{I['next']}</span></a></p>
      </div>
    </section>

    <section class="section" aria-label="Ways to reach us">
      <div class="wrap">
        <div class="contact-grid">
          <a class="contact-block contact-text" href="{SMS}">
            <span class="label">Text</span>
            <span class="v">{PHONE_DISPLAY}</span>
            <span class="s">Best for booking. Send a photo of the pest if you can.</span>
          </a>
          <a class="contact-block contact-mail" href="{MAILTO}">
            <span class="label">Email</span>
            <span class="v">{EMAIL.replace("@", "@<wbr>")}</span>
            <span class="s">Good for longer questions or sending a few photos.</span>
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap info-cols">
        <div>
          <h2 class="h3">Where we go</h2>
          <p>Jonesboro, Lake City, Brookland, Paragould, Bono and the surrounding area. If you’re close by and not sure, just ask.</p>
          <p class="not-treat"><span class="label">What we don’t treat</span>Termites, bed bugs, mosquitoes, weed control, and wildlife like moles, snakes, skunks and squirrels.</p>
        </div>
        <div>
          <h2 class="h3">What to send us</h2>
          <ul>
            <li>Your name and address</li>
            <li>What pests you’re seeing, and where</li>
            <li>A photo, if you have one</li>
            <li>Days or times that work best</li>
          </ul>
        </div>
      </div>
    </section>
"""

nf = """    <section class="page-hero plain" aria-labelledby="page-title">
      <div class="page-hero-body">
        <h1 class="h1" id="page-title">This page got away</h1>
        <p class="lead">The page you’re looking for doesn’t exist. Try one of these instead.</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="/">Home</a>
          <a class="btn" href="/services">Services</a>
          <a class="btn" href="/request">Request service</a>
        </div>
      </div>
    </section>
"""


# ======================= SERVICE PAGES =======================
# Pest pages that have a scene in the 3D demo: the stop to open it at, and the link text.
DEMO_AT = {
    "spider-control": ("spider", "See where they hide, in 3D"),
    "ant-control": ("anthill", "Follow an ant trail in 3D"),
    "wasp-control": ("nest", "See a nest under the eaves in 3D"),
    "tick-and-flea-control": ("ticks", "See where ticks wait, in 3D"),
}


def spage_body(p):
    sv = SVC_BY_ID[p["svc"]]
    demo = DEMO_AT.get(p["slug"])
    demo_link = f' <a href="/demo?at={demo[0]}">{demo[1]}</a>.' if demo else ""
    name, alt, widths, w, h = p["photo"]
    others = "".join(f'<li><a href="/{o["slug"]}">{o["nav"]}</a></li>' for o in SPAGES if o is not p and not o.get("town"))
    intro = (sv["intro"] + " We serve homes in Jonesboro, Lake City, Brookland, Paragould, Bono and the surrounding area. "
             "Most services run $60 to $200, depending on your home and what we’re treating.")
    town = p.get("town")
    if town:
        art = (svc_article(sv, aid="area", name=f"Around {town}", intro=p["area"], facts=p["notes"], link=False, tag=f"{p['county']}, AR") + "\n"
               + svc_article(sv, aid="details", name="How service works", intro=sv["intro"], facts=p["sections"], link=False))
        towns = [("/", "Jonesboro")] + [("/" + o["slug"], o["nav"]) for o in SPAGES if o.get("town") and o is not p]
        links = f"""        <div class="others">
          <h2 class="h3">Services</h2>
          <ul class="link-list">{others}<li><a href="/services">All services</a></li></ul>
        </div>
        <div class="others">
          <h2 class="h3">Other towns we serve</h2>
          <ul class="link-list">{"".join(f'<li><a href="{u}">{n}</a></li>' for u, n in towns)}</ul>
        </div>"""
    else:
        intro = (sv["intro"] + " We serve homes in Jonesboro, Lake City, Brookland, Paragould, Bono and the surrounding area. "
                 "Most services run $60 to $200, depending on your home and what we’re treating.")
        art = svc_article(sv, aid="details", name="How it works", intro=intro, facts=p["sections"] or sv["facts"], link=False)
        links = f"""        <div class="others">
          <h2 class="h3">Other services</h2>
          <ul class="link-list">{others}<li><a href="/services">All services</a></li></ul>
        </div>"""
    head = """    <section class="page-hero type-hero" aria-labelledby="page-title">
      <div class="page-hero-body">"""
    h1 = big_h1(p['h1'])
    if town:
        # keep "in Lake City" together so the town never splits across lines
        h1 = h1.replace(" in " + town, " in&nbsp;" + town.replace(" ", "&nbsp;"))
    return head + f"""
        <h1 class="h1" id="page-title">{h1}</h1>
        <script src="/js/fit.js?v={JS_V}"></script>
        <p class="lead">{p['lead']}{demo_link}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
{art}
{links}
      </div>
    </section>
""" + (faq_block(p["faq"]) if p.get("faq") else "")


# ======================= REQUEST SERVICE =======================
_svc_boxes = "\n".join(
    f'              <label class="req-svc"><input type="checkbox" name="svc" value="{t}"{" checked" if i == 0 else ""}><span><b>{t}</b><small>{d}</small></span></label>'
    for i, (t, d) in enumerate(REQUEST_SERVICES))
request_page = f"""    <section class="page-hero plain" aria-labelledby="page-title">
      <div class="page-hero-body">
        <h1 class="h1" id="page-title">Request service</h1>
        <p class="lead">Fill this out and we’ll call you to schedule. No payment needed.</p>
      </div>
    </section>

    <section class="section req-section">
      <div class="wrap">
        <ol class="req-steps" aria-label="How it works">
          <li><span class="mono">01</span><b>Request</b></li>
          <li><span class="mono">02</span><b>We call</b></li>
          <li><span class="mono">03</span><b>We treat</b></li>
        </ol>
        <div class="req-card" id="req">
          <form id="req-form" class="req-form" method="post" action="#" novalidate data-db="{REQUEST_DB}" data-key="{REQUEST_KEY}" data-login="{LOGIN}">
            <p class="req-msg" role="alert" hidden></p>
            <fieldset>
              <legend class="label">What do you need help with?</legend>
              <div class="req-svcs">
{_svc_boxes}
              </div>
            </fieldset>
            <fieldset>
              <legend class="label">Your info</legend>
              <label class="req-f">Full name<input class="req-in" name="name" autocomplete="name" required></label>
              <div class="req-2">
                <label class="req-f">Mobile phone<input class="req-in" name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
                <label class="req-f">Email <small>optional</small><input class="req-in" name="email" type="email" inputmode="email" autocomplete="email"></label>
              </div>
              <label class="req-f">Best time to reach you<select class="req-in" name="best_time"><option>Anytime</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
            </fieldset>
            <fieldset>
              <legend class="label">Service address</legend>
              <label class="req-f">Street address<input class="req-in" name="street" autocomplete="address-line1" required placeholder="House number and street"></label>
              <div class="req-2">
                <label class="req-f">City<input class="req-in" name="city" autocomplete="address-level2" placeholder="Jonesboro"></label>
                <label class="req-f">ZIP<input class="req-in" name="zip" inputmode="numeric" maxlength="5" autocomplete="postal-code"></label>
              </div>
              <label class="req-f">Anything we should know? <small>optional</small><textarea class="req-in" name="notes" rows="3" placeholder="Pests you’re seeing, pets, gate codes"></textarea></label>
            </fieldset>
            <input class="req-hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
            <div class="req-end">
            <label class="req-check"><input type="checkbox" name="acct"><span><b>Also create an account</b><small>See your visits and service reports online. Needs your email.</small></span></label>
            <label class="req-f req-pw" hidden>Choose a password <small>8 or more characters</small><input class="req-in" name="pw" type="password" autocomplete="new-password" minlength="8"></label>
            <label class="req-check"><input type="checkbox" name="consent" required><span>All Season Pest Control may contact me by phone, text or email about this request.</span></label>
            <button class="btn btn-primary req-go" type="submit">Request service {I['next']}</button>
            <p class="req-fine">Rather text? <a href="{SMS}">{PHONE_DISPLAY}</a></p>
            </div>
          </form>
          <div class="req-done" hidden>
            <h2 class="h2">Thank you</h2>
            <p class="req-done-text">We got your request and will call you to schedule.</p>
            <p class="req-fine">Questions? Text or call <a href="{SMS}">{PHONE_DISPLAY}</a>.</p>
          </div>
        </div>
      </div>
    </section>
    <script src="/js/request.js?v={JS_V}" defer></script>
"""


# ======================= PRIVACY =======================
_priv = [
 ("This website", "No cookies, tracking or ads. The request form goes to our customer system so we can call you."),
 ("Texts and email", "Used only to reply, quote and service you."),
 ("Customer accounts", "Stored with a secure cloud database provider. Account emails and alerts go through trusted delivery services."),
 ("Backups", "Backed up regularly and kept for a limited time. Only our team sees your records."),
 ("Sharing", "Never sold, rented or traded. Only the providers that run our systems handle it, or as the law requires."),
 ("Hosting", "Our hosting provider keeps standard server logs, like every website."),
 ("Children", "Our services are for adults 18 and older. We don’t knowingly collect information from anyone under 18."),
 ("Removing your info", f"Text {PHONE_DISPLAY} or <a href=\"mailto:{EMAIL}\">email us</a> and we’ll delete it, except records the law requires."),
 ("Changes", "x"),
]
privacy = f"""    <section class="privacy-page" aria-labelledby="page-title">
      <div class="wrap">
        <div class="privacy-head">
          <h1 class="h1" id="page-title">Privacy</h1>
          <p class="lead">The short version: we only keep what you send us, and we never sell it.</p>
          <p class="privacy-note">Updated December 2026. Changes are posted here.</p>
        </div>
        <dl class="privacy-list">
""" + "\n".join(f'          <div><dt class="label">{k}</dt><dd>{v}</dd></div>' for k, v in _priv if k != "Changes") + f"""
        </dl>
        <a class="back-link" href="/">{I['next']}<span>Back to the website</span></a>
      </div>
    </section>
"""


# ======================= /products (hidden product guide) =======================
# Reached only by typing the address: no links to it, not in the sitemap or llms.txt, noindex in the page
# and in an X-Robots-Tag header (vercel.json). Content is PRODUCT_GROUPS / PRODUCT_PLAN in data.py.
# Order on the page: shield and sword, how we spray, the full list, then each product in Russell's order.
def _glue(t):
    """Join the last three words with no-break spaces so no paragraph ends on a 1-3 word line."""
    w = t.split(" ")
    return t if len(w) < 5 else " ".join(w[:-3]) + " " + " ".join(w[-3:])


_KIND = {"Shield": "shield", "Sword": "sword", "Shield + sword": "both", "Bait": "bait", "Growth regulator": "igr"}
_ALL = [p for g in PRODUCT_GROUPS for p in g[3]]


def _fact(p, key):
    return next((v for k, v in p["facts"] if k == key), "")


def prod_article(n, p):
    short, how = PRODUCT_LEARN[p["id"]]
    facts = "\n".join(f'              <div><dt>{k}</dt><dd>{_glue(v)}</dd></div>' for k, v in p["facts"])
    top = [("Why we use it", p["why"]), ("How to apply it", how)]
    text = "".join(f'\n            <div><h4 class="label">{h}</h4><p>{_glue(t)}</p></div>' for h, t in top)
    if p.get("extra"):
        h, t = p["extra"]
        text += f'\n            <div class="prod-extra"><h4 class="label">{h}</h4><p>{_glue(t)}</p></div>'
    deep = [("In the rodent" if p["id"] == "contrac" else "In the bug", p["bug"]), ("In people and pets", p["body"])]
    more = "".join(f'\n              <div><h4 class="label">{h}</h4><p>{_glue(t)}</p></div>' for h, t in deep)
    if p.get("label"):
        more += '\n              <div><h4 class="label">Label notes</h4><ul>' + "".join(f"<li>{_glue(x)}</li>" for x in p["label"]) + "</ul></div>"
    return f"""        <article class="prod" id="{p['id']}" aria-labelledby="{p['id']}-name">
          <header class="prod-head">
            <span class="prod-n">{n:02d}</span>
            <h3 class="prod-name" id="{p['id']}-name">{p['name']}</h3>
            <p class="prod-meta"><span>{p['maker']}</span><span class="prod-kind kind-{_KIND[p['kind']]}">{p['kind']}</span></p>
          </header>
          <p class="prod-short">{_glue(short)}</p>
          <div class="prod-text">{text}
          </div>
          <details class="prod-more">
            <summary>Label facts</summary>
            <dl class="prod-facts">
{facts}
            </dl>
          </details>
          <details class="prod-more">
            <summary>How it works, in the bug and in people</summary>
            <div class="prod-text">{more}
            </div>
          </details>
        </article>
"""


def prod_group(gid, title, note, items, start):
    arts = "".join(prod_article(start + i, p) for i, p in enumerate(items))
    note_html = f"\n          <p>{_glue(note)}</p>" if note else ""
    return f"""    <section class="section prod-group" id="{gid}" aria-labelledby="{gid}-title">
      <div class="wrap">
        <div class="prod-sec-head">
          <span class="prod-sec-n">{start:02d}–{start + len(items) - 1:02d}</span>
          <h2 class="prod-sec-title" id="{gid}-title">{title}</h2>{note_html}
        </div>
{arts}      </div>
    </section>
"""


_g = PRODUCT_GROUPS
_starts = [1, 1 + len(_g[0][3]), 1 + len(_g[0][3]) + len(_g[1][3])]
_SHORT = {"taurus": "Fipronil 9.1%", "bifen": "Bifenthrin 0.2%", "fastcap": "Esfenvalerate 6.4% + prallethrin 1.6% + PBO 8%",
          "tandem": "Thiamethoxam 11.6% + lambda-cyhalothrin 3.5%", "advion": "Indoxacarb 0.05% (ant) / 0.6% (roach)"}
_rows = []
for _gi, _grp in enumerate(_g):
    for _i, _p in enumerate(_grp[3]):
        _rows.append(f'            <li><a href="#{_p["id"]}"><span class="ix-n">{_starts[_gi] + _i:02d}</span>'
                     f'<span class="ix-name">{_p["name"]}</span><span class="ix-active">{_SHORT.get(_p["id"], _fact(_p, "Active"))}</span>'
                     f'<span class="ix-kind kind-{_KIND[_p["kind"]]}">{_p["kind"]}</span></a></li>')
_plan = "".join(f'          <li><span class="plan-n">{i:02d}</span><div><h3 class="plan-name">{t}</h3><p>{_glue(d)}</p></div></li>\n'
                for i, (t, d) in enumerate(PRODUCT_PLAN, 1))
_terms = "\n".join(f'          <div><dt>{k}</dt><dd>{_glue(v)}</dd></div>' for k, v in PRODUCT_TERMS)
_start = "\n".join(f'          <div><dt>{k}</dt><dd>{_glue(v)}</dd></div>' for k, v in PRODUCT_START)
products_page = f"""    <section class="page-hero plain prod-hero" aria-labelledby="page-title">
      <div class="page-hero-body">
        <span class="label">Product guide</span>
        <h1 class="h1" id="page-title">Products</h1>
        <p class="lead">{_glue("What we spray, where we spray it, how to apply it, and what each product does inside a bug and inside a person.")}</p>
        <ol class="prod-toc" aria-label="On this page">
          <li><a href="#start"><span>A</span>Start here</a></li>
          <li><a href="#shield-sword"><span>B</span>Shield and sword</a></li>
          <li><a href="#plan"><span>C</span>How we spray</a></li>
          <li><a href="#starting"><span>D</span>Starting a business</a></li>
          <li><a href="#terms"><span>E</span>Words you’ll hear</a></li>
          <li><a href="#list"><span>F</span>All products</a></li>
        </ol>
      </div>
    </section>

    <section class="section" id="start" aria-labelledby="start-title">
      <div class="wrap">
        <div class="prod-sec-head">
          <span class="prod-sec-n">A</span>
          <h2 class="prod-sec-title" id="start-title">Start here</h2>
        </div>
        <div class="prod-read">
          <p>{_glue("You don’t need to learn all fourteen products at once. Learn shield and sword, learn the three products we start with, and learn how we use them. That covers most houses on most days.")}</p>
                    <p>{_glue("If anything on this page ever disagrees with the label on the container, the label wins.")}</p>
        </div>
      </div>
    </section>

    <section class="section prod-intro" id="shield-sword" aria-labelledby="ss-title">
      <div class="wrap">
        <div class="prod-sec-head">
          <span class="prod-sec-n">B</span>
          <h2 class="prod-sec-title" id="ss-title">Shield and sword</h2>
          <p>Every product we spray is one of two types.</p>
        </div>
        <div class="ss-grid">
          <div class="ss-col">
            <h3 class="ss-name kind-shield">Shield <span>repellent</span></h3>
            <p>{_glue("A shield keeps the house safe. It puts a barrier around the outside, and it kills some bugs, but its main job is to protect. Repellents are pyrethroids, and their chemical names end in <span class=nw>“-thrin”</span>.")}</p>
            <dl class="ss-shelf">
              <div><dt>Lambda-cyhalothrin</dt><dd>Demand CS, Tandem</dd></div>
              <div><dt>Bifenthrin</dt><dd>Bifen L/P</dd></div>
              <div><dt>Deltamethrin</dt><dd>Delta Dust</dd></div>
              <div><dt>Prallethrin</dt><dd>Wasp-Freeze II, Onslaught FastCap</dd></div>
              <div><dt>Esfenvalerate</dt><dd>Onslaught, Onslaught FastCap (a pyrethroid without the “-thrin”)</dd></div>
            </dl>
          </div>
          <div class="ss-col">
            <h3 class="ss-name kind-sword">Sword <span>non-repellent</span></h3>
            <p>{_glue("If there are ants, we need a sword. Bugs can’t tell a non-repellent is there, so they walk through it, eat it and carry it home to the colony. Our sword for a first treatment is Taurus.")}</p>
            <dl class="ss-shelf">
              <div><dt>Fipronil</dt><dd>Taurus SC</dd></div>
              <div><dt>Dinotefuran</dt><dd>Alpine WSG, Alpine PT</dd></div>
              <div><dt>Thiamethoxam</dt><dd>Tandem</dd></div>
              <div><dt>Indoxacarb</dt><dd>Advion gel (bait)</dd></div>
              <div><dt>Boric acid</dt><dd>Niban (bait)</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="plan" aria-labelledby="plan-title">
      <div class="wrap">
        <div class="prod-sec-head">
          <span class="prod-sec-n">C</span>
          <h2 class="prod-sec-title" id="plan-title">How we spray</h2>
          <p>{_glue("Demand, Alpine WSG and Taurus are the three products to start with. This is how we use them.")}</p>
        </div>
        <ol class="plan-steps">
{_plan}        </ol>
        <dl class="prod-rules">
          <div><dt>Taurus limit</dt><dd>{_glue("Up to twice a year. The label caps it at two applications a year at 0.06%.")}</dd></div>
          <div><dt>Groups</dt><dd>{_glue("Demand, Onslaught FastCap and the lambda-cyhalothrin in Tandem are all Group 3A pyrethroids. The thiamethoxam in Tandem (Group 4A) is what changes the mode of action when a house keeps calling us back.")}</dd></div>
          <div><dt>Labels</dt><dd>{_glue("Rates and limits on this page are from the current labels as of December 2026. If a label differs from this page, follow the label.")}</dd></div>
        </dl>
      </div>
    </section>

    <section class="section" id="starting" aria-labelledby="starting-title">
      <div class="wrap">
        <div class="prod-sec-head">
          <span class="prod-sec-n">D</span>
          <h2 class="prod-sec-title" id="starting-title">Starting a business</h2>
        </div>
        <dl class="prod-rules">
{_start}
        </dl>
      </div>
    </section>

    <section class="section" id="terms" aria-labelledby="terms-title">
      <div class="wrap">
        <div class="prod-sec-head">
          <span class="prod-sec-n">E</span>
          <h2 class="prod-sec-title" id="terms-title">Words you’ll hear</h2>
        </div>
        <dl class="prod-rules">
{_terms}
        </dl>
      </div>
    </section>

    <section class="section" id="list" aria-labelledby="list-title">
      <div class="wrap">
        <div class="prod-sec-head">
          <span class="prod-sec-n">F</span>
          <h2 class="prod-sec-title" id="list-title">All products</h2>
        </div>
        <ol class="prod-ix">
          <li class="ix-head" aria-hidden="true"><span class="ix-n">No.</span><span class="ix-name">Product</span><span class="ix-active">Active</span><span class="ix-kind">Type</span></li>
""" + "\n".join(_rows) + """
        </ol>
      </div>
    </section>

""" + "".join(prod_group(*grp, _starts[i]) for i, grp in enumerate(_g))


pages = {
    "index.html": page("/", "Pest Control in Jonesboro &amp; Lake City, AR | All Season",
                       "Mobile pest control for homes in Jonesboro, Lake City and Northeast Arkansas. General pest, rodents, wasps, ticks and fleas, and German roaches. Text 870-919-7114 to book.",
                       home, preload_hero=True),
    "services.html": page("/services", "Pest Control Services in Jonesboro, AR | All Season Pest Control",
                          "General pest control, rodent control, wasps, tick and flea yard treatment, and German roach treatment in Jonesboro and Lake City, AR.", services),
    "about.html": page("/about", "About Us | All Season Pest Control, Jonesboro AR",
                       "All Season Pest Control is a local, licensed pest control company serving homes in Jonesboro and Lake City, AR. Text 870-919-7114 to book.", about, cta=None),
    "contact.html": page("/contact", "Contact and booking | All Season Pest Control",
                         f"Book pest control in Jonesboro and Lake City, AR. Text {PHONE_DISPLAY} or email {EMAIL}.", contact, cta=None),
    "privacy.html": page("/privacy", "Privacy Policy | All Season Pest Control",
                         "All Season Pest Control’s privacy policy: what the website, the customer app and our email collect, and who handles it.", privacy, cta=None),
    "request.html": page("/request", "Request pest service | All Season Pest Control",
                         "Request pest control in Jonesboro, Lake City, Brookland, Paragould and Bono, AR. Fill out the form and we’ll call you to schedule.", request_page, cta=None),
    "products.html": page("/products", "Product guide | All Season Pest Control",
                          "The products All Season Pest Control uses, why and where we use them, and how each one works.", products_page, cta=None),
    "404.html": page("/404", "Page not found | All Season Pest Control", "Page not found.", nf, cta=None),
}
for p in SPAGES:
    pages[p["slug"] + ".html"] = page("/" + p["slug"], p["title"], p["desc"], spage_body(p))

def _glue_ends(html):
    """Keep the last three words of each lead and intro paragraph together, so long paragraphs never
    end on a lone word on small phones (CSS balance/pretty don't reach paragraphs this long)."""
    def fix(m):
        inner = m.group(2)
        cut = inner.rfind(">") + 1
        head, tail = inner[:cut], inner[cut:]
        if tail.strip() == "":
            k = inner.rfind("</")
            if k <= 0:
                return m.group(0)
            cut = inner.rfind(">", 0, k) + 1
            head, tail, close = inner[:cut], inner[cut:k], inner[k:]
        else:
            close = ""
        words = tail.split(" ")
        if len(words) >= 4:
            tail = " ".join(words[:-3]) + " " + "\u00a0".join(words[-3:])
        return m.group(1) + head + tail + close + m.group(3)
    html = _re2.sub(r'(<p class="(?:lead|svc-intro)">)(.*?)(</p>)', fix, html)
    return _re2.sub(r'(<blockquote[^>]*>)(.*?)(</blockquote>)', fix, html, flags=_re2.S)


for fname, html in pages.items():
    html = _glue_ends(html)
    with open(os.path.join(OUT, fname), "w") as f:
        f.write(html)
# llms.txt: a plain summary of the business for AI assistants and search tools (llmstxt.org format)
_plain = lambda t: _re2.sub(r"<[^>]+>", "", t).replace("&amp;", "&")
_towns = [x["town"] for x in SPAGES if x.get("town")]
llms = f"""# All Season Pest Control

> Locally owned mobile pest control for homes in Jonesboro, Arkansas and the surrounding area of Northeast Arkansas. Book by text at {PHONE_DISPLAY} or email {EMAIL}.

- Service area: Jonesboro, {", ".join(_towns)}, and Craighead and Greene counties, AR
- Main service: general pest control every two months, with free re-services between visits
- Booking: text {PHONE_DISPLAY} or email {EMAIL}
- Price range: $60 to $200

## Services

""" + "\n".join(f"- [{_plain(x['name'])}]({SITE}{SVC_URL.get(x['id'], '/services#' + x['id'])}): {_plain(x['line'])} ({_plain(x.get('tag', ''))})" for x in SERVICES) + f"""

## Pages

- [Home]({SITE}/): what we do, how service works, reviews and FAQ
- [Services]({SITE}/services): every service with what is covered
""" + "\n".join(f"- [{x['title'].split(' | ')[0]}]({SITE}/{x['slug']}): {_plain(x['desc']).split('. Text')[0]}" for x in SPAGES) + f"""
- [About Us]({SITE}/about): who we are
- [Request service]({SITE}/request): request form
- [Contact]({SITE}/contact): how to book

## Optional

- [Team and customer sign-in]({LOGIN}): for customers and staff with an account; not public information
"""
open(os.path.join(OUT, "llms.txt"), "w").write(llms)
print("wrote", len(pages), "pages")
