"""Generator for the All Season static pages. Writes plain HTML into the repo."""
from urllib.parse import quote
import json, os

import os
OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://www.allseasonpestllc.com"
PHONE_DISPLAY = "870-919-7114"
PHONE_E164 = "+18709197114"
EMAIL = "gmail@allseasonpestllc.com"
LOGIN = "https://app.allseasonpestllc.com/"
# Request form (/request): sends each request into All Season's bugRoots database, the same `requests` table the app's own
# request page uses. This is the public "anon" key the app already serves at app.allseasonpestllc.com/api/config; the
# database only lets it add a request, not read anything.
REQUEST_DB = "https://dzafqveyswgcbvyxzrie.supabase.co"
REQUEST_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR6YWZxdmV5c3dnY2J2eXh6cmllIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0MDc3NTksImV4cCI6MjEwODk4Mzc1OX0.s_pTT61DzRnfqbOdBBhfPbZ_sx0XvwbreJ5gASgyPZk"
REQUEST_SERVICES = [("General pest", "Ants, spiders, roaches, crickets and more"), ("Wasps", "Nests around eaves, decks and sheds"),
  ("Rodents", "Mice, voles and rats"), ("Ticks & fleas", "Yard treatment, outside only"),
  ("German roaches", "Targeted inside treatment"), ("Not sure", "Tell us what you’re seeing")]  # bugRoots: one login for the team CRM and the customer portal
GOOGLE = "https://share.google/6zaQ4N0pLayfZ2dnY"


def sms(body):
    return f"sms:{PHONE_E164}?&body=" + quote(body)


FORM = ("Hi! I’m contacting All Season Pest Control.\n\n"
        "Name:\n\nCity:\n\nService address (optional):\n\n"
        "What pests are you noticing?\n\n"
        "Where are you noticing them? (Inside, outside, garage, etc.)\n\n"
        "Additional details or concerns:\n\nPhotos (optional):\n")
SMS = sms(FORM)
SMS_PHOTO = SMS
SMS_AREA = SMS
MAILTO = f"mailto:{EMAIL}?subject=" + quote("Pest service request") + "&body=" + quote(FORM)


def svg(paths):
    return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{paths}</svg>'


I = {
    "prev": svg('<path d="M15 5 8 12l7 7"/>'),
    "next": svg('<path d="m9 5 7 7-7 7"/>'),
    "sms": svg('<path d="M19.5 11.5a7.5 7.5 0 0 1-10.9 6.7L4.5 19.5l1.2-4.1A7.5 7.5 0 1 1 19.5 11.5Z"/><path d="M8.75 11.5h.01M12 11.5h.01M15.25 11.5h.01"/>'),
    "mail": svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>'),
    "menu": '<span class="burger" aria-hidden="true"><span></span><span></span><span></span></span>',
}

NAV = [("/", "Home"), ("/services", "Services"), ("/demo", "3D Demo"), ("/about", "About Us"), ("/contact", "Contact")]

SERVICES = [
    {
        "id": "general-pest", "name": "General pest control", "short": "General pest", "tag": "Every two months",
        "line": "Ants, spiders, wasps, crickets and the other bugs trying to get inside.", "roster_tag": "Every 2 months",
        "intro": "Our main service. We treat the outside of the home so common bugs are stopped before they get in, then come back every two months so it doesn’t start over.",
        "facts": [
            ("Covers", "<ul><li>Ants</li><li>Spiders</li><li>Wasps and mud daubers</li><li>Crickets</li><li>Earwigs and silverfish</li><li>Centipedes and millipedes</li><li>Other common invading insects</li></ul>"),
            ("What we treat", "The foundation and eaves around the home, plus spot treatment from the front curb to the back of the property where it’s needed."),
            ("Inside the home", "Interior and garage treatment is available if you want it. It isn’t required."),
            ("Between visits", "If bugs come back between scheduled visits, we come back out at no charge. Re-services are unlimited."),
        ],
    },
    {
        "id": "rodent-control", "name": "Rodent control", "short": "Rodents", "tag": "Monitoring and control",
        "line": "Mice and rats. Bait stations, traps and follow-up until activity drops.", "roster_tag": "Ongoing",
        "intro": "We find where mice and rats are active, set up bait stations and traps, and keep checking until the activity drops off.",
        "facts": [
            ("What’s included", "Inspection of active areas, exterior bait stations, sticky traps and ongoing monitoring."),
            ("Prevention", "We’ll point out openings and conditions around the home that are bringing rodents in, so you can close them up."),
            ("Follow-up", "Visits are based on how much activity we’re seeing, not a one-size schedule."),
            ("Not included", "Moles, snakes, skunks and squirrels."),
        ],
    },
    {
        "id": "wasps", "name": "Wasps", "short": "Wasps", "tag": "Included with general pest",
        "line": "Paper wasps and mud daubers on eaves, porches and sheds. Part of general pest service.", "roster_tag": "Included",
        "intro": "Wasps are covered by our general pest service, not sold separately. We knock down and treat nests around the home on every visit, from paper wasps under the eaves to mud daubers on porches and sheds.",
        "facts": [
            ("Common spots", "<ul><li>Eaves and soffits</li><li>Porch and patio ceilings</li><li>Sheds and outbuildings</li><li>Play sets and fences</li></ul>"),
            ("If they come back", "Mud daubers and wasps like to rebuild. If new nests pop up between visits, we come back and handle them at no charge."),
        ],
    },
    {
        "id": "tick-flea", "name": "Ticks &amp; fleas", "short": "Ticks &amp; fleas", "tag": "Add-on to general pest",
        "line": "Yard treatment for ticks and fleas. Outside only.", "roster_tag": "Add-on",
        "intro": "A granular treatment spread across the yard to knock down ticks and fleas where they live: shady spots, pet areas, and the edges where wildlife passes through.",
        "facts": [
            ("Best for", "Homes with pets, shaded yards, wildlife traffic, or ticks and fleas that keep coming back outside."),
            ("Good to know", "This is an exterior yard treatment only. We don’t treat for fleas inside the home."),
            ("How to get it", "Added on to a general pest service plan."),
        ],
    },
    {
        "id": "german-roaches", "name": "German roaches", "short": "German roaches", "tag": "Monthly until gone",
        "line": "Inside treatment and monthly follow-up until they’re gone.", "roster_tag": "Monthly",
        "intro": "German roaches live and breed indoors, so they need more than routine pest service. We inspect, treat cracks and crevices, bait, and come back monthly until they’re gone.",
        "facts": [
            ("What’s included", "A detailed inspection, crack-and-crevice treatment, baiting and follow-up visits."),
            ("Schedule", "Monthly treatment until the infestation is eliminated."),
            ("Good to know", "How fast it clears up depends on how bad it is and on keeping food and clutter down between visits. We’ll tell you what helps."),
        ],
    },
]


MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
SEASONS = [
    ("winter", "Winter", [11, 0, 1], "Spiders take over the garage.",
     "Garages stay dark, quiet and undisturbed all winter, which is perfect for spiders. Left alone, they multiply unchecked until spring, and that’s where bigger spring infestations start. Mice and German roaches move indoors too.",
     "Spiders in garages, mice, rats, German roaches",
     "Treating garages, corners and entry points now so spiders don’t get a whole winter to multiply, plus rodent stations and inside roach treatment where needed."),
    ("spring", "Spring", [2, 3, 4], "Ants and wasps wake up.",
     "Ant trails start showing up along foundations and in kitchens. Wasps start building new nests, and ticks get active in the yard.",
     "Ants, wasps, ticks, spiders",
     "Getting the outside treatment in place early and knocking down nests while they’re still small."),
    ("summer", "Summer", [5, 6, 7], "Peak season outside.",
     "Wasp nests are at their biggest, ticks and fleas are heavy in shaded yards, and ants and crickets are everywhere.",
     "Wasps, fleas, ticks, ants, crickets",
     "Keeping recurring service on schedule, treating nests, and yard treatment for ticks and fleas."),
    ("fall", "Fall", [8, 9, 10], "Everything looks for a way in.",
     "As it cools off, crickets, spiders and mice push toward the house looking for shelter for the winter.",
     "Crickets, spiders, mice, millipedes",
     "A strong outside treatment before the weather turns, plus rodent stations before mice move in."),
]

SPECIMENS = [
    ("spider-eggsac", "Wolf spider with egg sac", "", "Wolf spider carrying an egg sac across a floor"),
    ("spider-patio", "Wolf spider", "", "Wolf spider on a concrete patio"),
    ("spider-brick", "Spider in a brick corner", "", "Spider tucked into the corner of a brick wall"),
    ("spider-banded", "Banded-leg spider", "", "Spider with banded legs on light brick"),
    ("spider-night", "Wolf spider at night", "", "Wolf spider on a sidewalk at night"),
    ("spider-jar", "Brown recluse", "", "Brown recluse caught on the inside of a jar lid"),
]

REVIEWS = [
    ("Audie V.", "Great experience overall. Zamir was professional and helpful, explaining everything clearly without being pushy. Russell showed up on time, was respectful, and did a thorough job. Highly recommend this team for reliable pest control."),
    ("David D.", "I had a fantastic time with this company. From the beginning of the consultation, to the thorough explanation of what the service would include, it was a well versed, detailed, and customer focused product! Zamir and Russell definitely made me feel heard and valued. I will continue to use them for the foreseeable future!"),
    ("Nepenthe", "I gotta say I was skeptical at first because in the past we haven’t received the best work from other pest control companies but when the owners Zamir and Russel came by and knocked on our door they promised to get rid of our ant problem that we were having in our backyard. They did a great job and made sure to get every spot that we were seeing bugs. AMAZING RESULTS! We spend most of our time in the yard and I haven’t had any of those pesky ants crawling over my legs. If your looking for a pest control service definitely give these guys a shot, they know what they are doing!"),
    ("Atticus", "Russel and Zamir were amazing!! They were thorough and took the time to answer all our questions, would highly recommend to anyone!!"),
    ("Tami K.", "Russell and Zamir were both very polite and professional. Highly recommend."),
    ("H3rro", "Highly recommend! Very polite and take care of me and family from all bugs!"),
]

PESTS_TICKER = ["Spiders", "Ants", "Wasps", "Mice", "Rats", "Ticks", "Fleas", "German roaches", "Crickets", "Earwigs", "Silverfish", "Centipedes"]

LD = {
    "@context": "https://schema.org", "@type": "LocalBusiness", "@id": SITE + "/#business",
    "name": "All Season Pest Control", "url": SITE + "/", "image": SITE + "/img/og/home.jpg", "logo": SITE + "/img/icon-512.png",
    "telephone": PHONE_E164, "email": EMAIL, "priceRange": "$60-$200",
    "address": {"@type": "PostalAddress", "addressLocality": "Jonesboro", "addressRegion": "AR", "addressCountry": "US"},
    "areaServed": [{"@type": "City", "name": "Jonesboro, AR"}, {"@type": "City", "name": "Lake City, AR"}, {"@type": "City", "name": "Brookland, AR"}, {"@type": "City", "name": "Paragould, AR"}, {"@type": "City", "name": "Bono, AR"},
                   {"@type": "AdministrativeArea", "name": "Craighead County, AR"}, {"@type": "AdministrativeArea", "name": "Greene County, AR"}],
    "sameAs": [GOOGLE],
    "description": "Mobile pest control for homes in Jonesboro, Lake City and the surrounding area of Northeast Arkansas.",
    "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Pest control services", "itemListElement": [
        {"@type": "Offer", "itemOffered": {"@type": "Service", "name": n}} for n in
        ["General pest control", "Ant control", "Spider control", "Rodent control", "Wasp and mud dauber control", "Tick and flea yard treatment", "German roach control"]]},
}


SVC_URL = {"rodent-control": "/rodent-control", "wasps": "/wasp-control", "tick-flea": "/tick-and-flea-control", "german-roaches": "/german-roach-control", "general-pest": "/services#general-pest"}

SPAGES = [
  {"slug": "spider-control", "svc": "general-pest", "nav": "Spiders",
   "title": "Spider Control in Jonesboro, AR | All Season Pest Control",
   "desc": "Spider control for homes in Jonesboro and Lake City, AR. We treat garages, eaves and the foundation, with free re-services between visits. Text 870-919-7114.",
   "h1": "Spider control in Jonesboro",
   "lead": "Spiders are the biggest thing we see in Jonesboro homes, especially in garages over the winter. Spider control is part of our general pest service, with free re-services if they come back.",
   "photo": ("spider-eggsac", "Wolf spider carrying an egg sac across a floor inside a Jonesboro home", [420, 720], 720, 720),
   "sections": [
     ("Why winter matters", "Garages stay dark, quiet and undisturbed all winter, which is perfect for spiders. Left alone, they multiply unchecked until spring, and that’s where bigger spring infestations start. Treating now means they don’t get a whole winter to build up."),
     ("What we treat", "The garage, the foundation and the eaves, plus spot treatment across the yard where spiders hide. We also clear webs from the eaves with a web brush. Inside treatment is available if you want it."),
     ("What we find", "Mostly wolf spiders, from the yard into garages and floors. We also run into brown recluses, which like boxes, closets and quiet corners."),
     ("If they come back", "We treat every two months. If spiders show up between visits, text us and we come back out at no charge."),
   ]},
  {"slug": "ant-control", "svc": "general-pest", "nav": "Ants",
   "title": "Ant Control in Jonesboro, AR | All Season Pest Control",
   "desc": "Ant control for homes in Jonesboro, Lake City and Brookland, AR. Part of general pest service every two months, with free re-services if they come back. Text 870-919-7114.",
   "h1": "Ant control in Jonesboro",
   "lead": "Ants are covered by our general pest service. We treat around the outside of your home to stop them before they get in, and come back free if they show up between visits.",
   "photo": ("spray", "Technician spraying the foundation of a brick home in Jonesboro", [480, 700, 900, 1100], 1100, 1344),
   "sections": [
     ("What we treat", "The foundation and eaves around the home, where ants trail in, plus spot treatment across the yard where it’s needed."),
     ("Inside the home", "Interior treatment is available if ants are already inside. It isn’t required."),
     ("How often", "Every two months, as part of general pest service. Ants aren’t a separate charge."),
     ("If they come back", "Text us and we come back out at no charge. Re-services are unlimited."),
   ]},
  {"slug": "rodent-control", "svc": "rodent-control", "nav": "Rodents",
   "title": "Rodent Control in Jonesboro, AR | All Season Pest Control",
   "desc": "Mouse and rat control in Jonesboro and Lake City, AR. Bait stations, traps and follow-up visits until activity drops. Text 870-919-7114.",
   "h1": "Rodent control in Jonesboro",
   "lead": "Mice and rats move toward houses as it cools off. We find where they’re active, set bait stations and traps, and keep checking until the activity drops.",
   "photo": ("truck-woods", "All Season Pest Control truck on a wooded road near Jonesboro", [1012], 1012, 800),
   "sections": None},
  {"slug": "wasp-control", "svc": "wasps", "nav": "Wasps",
   "title": "Wasp and Mud Dauber Control in Jonesboro, AR | All Season",
   "desc": "Wasp and mud dauber nest removal in Jonesboro and Lake City, AR. Included with general pest service, with free re-services if they rebuild. Text 870-919-7114.",
   "h1": "Wasp and mud dauber control in Jonesboro",
   "lead": "Wasps are included with our general pest service, not sold separately. We knock down and treat nests on every visit, and come back free if they rebuild.",
   "photo": ("web-brush", "Web brush on a long pole used to reach nests and webs under the eaves", [640, 1012], 1012, 1400),
   "sections": None},
  {"slug": "tick-and-flea-control", "svc": "tick-flea", "nav": "Ticks and fleas",
   "title": "Tick and Flea Yard Treatment in Jonesboro, AR | All Season",
   "desc": "Tick and flea yard treatment in Jonesboro and Lake City, AR. Granular treatment for shaded spots, pet areas and yard edges. Outside only. Text 870-919-7114.",
   "h1": "Tick and flea yard treatment in Jonesboro",
   "lead": "A granular treatment spread across your yard to knock down ticks and fleas where they live. It’s an add-on to general pest service, and it’s outside only.",
   "photo": ("truck-day", "All Season Pest Control truck on a service call in Northeast Arkansas", [1012], 1012, 750),
   "sections": None},
  {"slug": "german-roach-control", "svc": "german-roaches", "nav": "German roaches",
   "title": "German Roach Control in Jonesboro, AR | All Season Pest Control",
   "desc": "German cockroach treatment in Jonesboro and Lake City, AR. Inspection, crack-and-crevice treatment and baiting, monthly until they’re gone. Text 870-919-7114.",
   "h1": "German roach control in Jonesboro",
   "lead": "German roaches live and breed indoors, so routine pest service won’t clear them up. We treat inside and come back monthly until they’re gone.",
   "photo": ("spray", "Technician spraying the foundation of a brick home in Jonesboro", [480, 700, 900, 1100], 1100, 1344),
   "sections": None},
]

PRICE_A = "Most of our services run $60 to $200, depending on your home and what we’re treating. Text us your address and what you’re seeing, and we’ll give you an exact price."

# Town pages. Everything in "area" and "notes" is about the town itself (where it is, what the land is like)
# or general pest behavior, written so it stays true. No claims about how often we're in a town or what we've found there.
TOWNS = [
  {"slug": "lake-city", "town": "Lake City", "county": "Craighead County", "og": ("truck-day", "16 miles east of Jonesboro, on the St. Francis River."),
   "desc": "Pest control for homes in Lake City, AR, on the St. Francis River. Spiders, ants, wasps, mice and rats, every two months with free re-services. Text 870-919-7114.",
   "lead": "We come out to homes in Lake City, about 16 miles east of Jonesboro on the St. Francis River. It’s part of our regular route out of Jonesboro, with the same service every two months and free re-services between visits.",
   "area": "Lake City sits on the west bank of the St. Francis River, in the flat farm country of eastern Craighead County. It’s one of the county’s two county seats. Open fields and low, damp ground decide a lot about which bugs end up at the house.",
   "notes": [
     ("Fall and winter", "When the fields are cut and the weather cools off, mice look for a warm way in. Garages, sheds and crawl spaces are the usual first stop, so that’s the time to get <a href=\"/rodent-control\">rodent stations</a> set up."),
     ("After heavy rain", "Low ground near the river stays wet. Crickets, millipedes and earwigs move up onto foundations and porches. They’re all covered by general pest service."),
     ("Summer", "Paper wasps and mud daubers build on porches, carports and sheds. <a href=\"/wasp-control\">Wasps</a> are part of general pest service, not an extra charge."),
     ("Mosquitoes", "We don’t treat for mosquitoes. People near the river ask about it a lot, so it’s good to know up front."),
   ],
   "faq": [
     ("Do you come out to Lake City regularly?", "Yes. Lake City is part of our regular route out of Jonesboro. General pest service is every two months, and if bugs come back between visits we come back out at no charge."),
     ("How much does pest control cost in Lake City?", PRICE_A),
     ("Do you spray for mosquitoes?", "No. We don’t offer mosquito treatment. We handle everyday pests, rodents, wasps, ticks and fleas, and German roaches."),
   ]},
  {"slug": "brookland", "town": "Brookland", "county": "Craighead County", "og": ("spray", "8 miles northeast of Jonesboro, on Highway 49."),
   "desc": "Pest control for homes in Brookland, AR, just northeast of Jonesboro. Ants, spiders, wasps, mice and more, with free re-services between visits. Text 870-919-7114.",
   "lead": "We come out to homes in Brookland, about 8 miles northeast of Jonesboro on Highway 49. It’s just up the road and part of our regular service area.",
   "area": "Brookland sits between Jonesboro and Paragould in northern Craighead County, and it has more than doubled in size since 2010. That means a lot of new neighborhoods right next to woods and open fields.",
   "notes": [
     ("New neighborhoods", "When land is cleared to build, the ants, spiders and mice that lived there go looking for the closest house. Homes on the edge of a field or tree line can see more of them in the first few years."),
     ("Spring", "Ant trails start showing up along foundations, driveways and kitchen counters. We treat the foundation and eaves so they’re stopped outside."),
     ("Winter", "Spiders move into garages, where it stays dark and quiet. Treating the garage in winter keeps them from building up before spring."),
     ("Yards by the woods", "Ticks and fleas wait in shade and along tree lines. Our <a href=\"/tick-and-flea-control\">tick and flea yard treatment</a> is an add-on to general pest, outside only."),
   ],
   "faq": [
     ("Is Brookland in your service area?", "Yes. Brookland is part of our regular service area, just up Highway 49 from Jonesboro."),
     ("How much does pest control cost in Brookland?", PRICE_A),
     ("We just moved into a new house. Do we need pest control?", "New homes near fields and woods often get ants, spiders and mice early on. General pest service every two months treats the foundation, the eaves and the yard so they’re stopped before they get in."),
   ]},
  {"slug": "paragould", "town": "Paragould", "county": "Greene County", "og": ("truck-woods", "20 miles north of Jonesboro, on Crowley’s Ridge."),
   "desc": "Pest control for homes in Paragould, AR, on Crowley’s Ridge. Spiders, wasps, ticks and fleas, mice and more, with free re-services between visits. Text 870-919-7114.",
   "lead": "We come out to homes in Paragould, about 20 miles north of Jonesboro up Highway 49. It’s part of our regular service area, with the same service every two months and free re-services between visits.",
   "area": "Paragould is the county seat of Greene County, on the eastern edge of Crowley’s Ridge. The ridge is a long line of wooded hills with farmland on both sides, and all that shade and leaf litter gives bugs plenty of cover.",
   "notes": [
     ("Ticks", "Shaded yards and wood lines are where ticks wait for a ride. Our <a href=\"/tick-and-flea-control\">tick and flea yard treatment</a> goes after those spots. It’s an add-on to general pest, outside only."),
     ("Spiders", "Wolf spiders wander in from wooded yards, and brown recluses hide in boxes, closets and quiet corners. In winter the garage is where they build up. <a href=\"/spider-control\">Spider control</a> is part of general pest."),
     ("Wasps", "Paper wasps under the eaves and mud daubers on porches and sheds. They’re included with general pest, and we treat nests on every visit."),
   ],
   "faq": [
     ("Do you come all the way to Paragould?", "Yes. Paragould is part of our regular service area. Text us your address and we’ll set up a time."),
     ("How much does pest control cost in Paragould?", PRICE_A),
     ("Can you treat my yard for ticks?", "Yes. Tick and flea yard treatment is an add-on to general pest service. It’s an outside treatment only, aimed at shade, pet areas and the edges of the yard."),
   ]},
  {"slug": "bono", "town": "Bono", "county": "Craighead County", "og": ("web-brush", "8 miles northwest of Jonesboro, on Highway 63."),
   "desc": "Pest control for homes in Bono, AR, northwest of Jonesboro. Wasps on sheds and shops, mice, spiders and ants, with free re-services between visits. Text 870-919-7114.",
   "lead": "We come out to homes in Bono, about 8 miles northwest of Jonesboro on Highway 63. It’s part of our regular service area.",
   "area": "Bono sits on the west side of Crowley’s Ridge in northwestern Craighead County, where the hills give way to farmland. Homes out this way often have a shop, shed or barn out back, and those buildings draw their own bugs.",
   "notes": [
     ("Shops and sheds", "Wasps and mud daubers love sheds, shops and carports. They’re covered by general pest service, and if they rebuild between visits we come back at no charge."),
     ("Fall", "When the fields around town are cut and it cools off, mice head for houses and outbuildings. That’s the time to get <a href=\"/rodent-control\">rodent stations</a> out."),
     ("Pasture and tree lines", "Yards that back up to pasture or woods are where ticks and fleas wait. <a href=\"/tick-and-flea-control\">Tick and flea yard treatment</a> is an add-on to general pest, outside only."),
   ],
   "faq": [
     ("Is Bono in your service area?", "Yes. Bono is part of our regular service area, up Highway 63 from Jonesboro."),
     ("How much does pest control cost in Bono?", PRICE_A),
     ("Do you treat sheds and shops?", "Yes. Wasp and mud dauber nests on sheds, shops and carports are covered by general pest service, along with spot treatment across the property where it’s needed."),
   ]},
]


def _town(t):
    town = t["town"]
    return {"slug": t["slug"], "svc": "general-pest", "nav": town, "town": town, "county": t["county"],
     "title": f"Pest Control in {town}, AR | All Season Pest Control",
     "desc": t["desc"], "h1": f"Pest control in {town}",
     "lead": t["lead"] + " Book by text or email, and we’ll set up a time.",
     "area": t["area"], "notes": t["notes"], "faq": t["faq"], "og": t["og"],
     "photo": ("truck-day", f"All Season Pest Control truck on a service call near {town}", [1012], 1012, 750),
     "sections": [
       ("General pest", "Ants, spiders, wasps, crickets and other common bugs. We treat the foundation, the eaves and the yard every two months, with free re-services between visits."),
       ("Also available", '<ul><li><a href="/rodent-control">Rodents</a></li><li><a href="/tick-and-flea-control">Ticks and fleas</a></li><li><a href="/german-roach-control">German roaches</a></li></ul>'),
       ("Booking", f"Text 870-919-7114 or email gmail@allseasonpestllc.com with your address in {town} and what you’re seeing. A photo helps."),
     ]}

SPAGES += [_town(t) for t in TOWNS]

# Questions for each service page. Answers only use what's already stated elsewhere on the site.
SERVICE_FAQ = {
  "spider-control": [
    ("Why are there so many spiders in my garage in winter?", "Garages stay dark, quiet and undisturbed all winter, which is perfect for spiders. Left alone, they multiply until spring. Treating the garage now keeps that from happening."),
    ("Is spider control a separate service?", "No. Spiders are covered by our general pest service every two months. If they show up between visits, we come back out at no charge."),
    ("Do you treat brown recluses?", "Yes. Brown recluses are covered along with other spiders. They like boxes, closets and quiet corners, so inside and garage treatment helps. Inside treatment is there if you want it."),
  ],
  "ant-control": [
    ("Are ants an extra charge?", "No. Ants are covered by general pest service every two months."),
    ("Do you need to treat inside for ants?", "Not usually. We stop them at the foundation and eaves. If ants are already inside, interior treatment is available."),
    ("What if the ants come back?", "Text us and we come back out at no charge. Re-services are unlimited."),
  ],
  "rodent-control": [
    ("When do mice usually move in?", "As it cools off in the fall, mice and rats push toward houses looking for shelter. Getting bait stations out before then helps."),
    ("How often do you check on things?", "Follow-up visits are based on how much activity we’re seeing, not a one-size schedule. We keep checking until it drops off."),
    ("Do you handle moles, snakes or squirrels?", "No. Rodent control covers mice and rats. For moles, snakes, skunks and squirrels, a wildlife specialist is your best bet."),
  ],
  "wasp-control": [
    ("Is wasp nest removal extra?", "No. Wasps and mud daubers are part of our general pest service. We knock down and treat nests on every visit."),
    ("What if they build again?", "Wasps and mud daubers like to rebuild. If new nests show up between visits, we come back and handle them at no charge."),
    ("Where do you usually find nests?", "Eaves and soffits, porch and patio ceilings, sheds and outbuildings, play sets and fences."),
  ],
  "tick-and-flea-control": [
    ("Do you treat for fleas inside the house?", "No. This is an outside yard treatment only. We don’t treat for fleas inside the home."),
    ("Can I get tick and flea treatment by itself?", "It’s an add-on to a general pest service plan."),
    ("Where in the yard do you treat?", "Where ticks and fleas live: shady spots, pet areas, and the edges of the yard where wildlife passes through."),
  ],
  "german-roach-control": [
    ("Why doesn’t regular pest service take care of German roaches?", "German roaches live and breed indoors, so treating the outside doesn’t reach them. They need inside treatment and baiting."),
    ("How long until they’re gone?", "We come back monthly until they’re gone. How fast depends on how bad it is and on keeping food and clutter down between visits. We’ll tell you what helps."),
    ("What’s included?", "A detailed inspection, crack-and-crevice treatment, baiting and monthly follow-up visits."),
  ],
}
for _p in SPAGES:
    if _p["slug"] in SERVICE_FAQ:
        _p["faq"] = SERVICE_FAQ[_p["slug"]]

# ---------------------------------------------------------------------------------------------
# /products: the hidden product guide (Dec 10 2026). Not linked anywhere, not in the sitemap,
# noindex. Products are listed in the order Russell gave them; keep that order.
# Figures come from the current EPA labels, SDS sheets and NPIC / FAO-WHO toxicology reviews.
# "kind" is the tag: Shield (repellent), Sword (non-repellent), Shield + sword, Bait, Growth regulator.
PRODUCT_GROUPS = [
  ("lineup", "Main lineup", "Required to start. Demand outside, Alpine inside, Taurus for ants.", [
    {"id": "demand", "name": "Demand CS", "maker": "Syngenta", "kind": "Shield",
     "facts": [("Active", "Lambda-cyhalothrin 9.7%"), ("Class", "Pyrethroid, IRAC Group 3A"),
               ("Form", "Capsule suspension (microencapsulated)"), ("Signal word", "Caution"),
               ("Label rate", "0.2 to 0.8 fl oz per gallon (0.015% to 0.06%)"),
               ("Where we use it", "Outside: the foundation band and the underside of the eaves")],
     "why": "Our shield, and the product on our regular visits. The lambda-cyhalothrin is sealed in tiny capsules that sit on the treated surface, and a bug walking across it picks them up.",
     "bug": "Pyrethroids hold open the sodium channels in a bug’s nerves. The nerve keeps firing until the bug loses control and dies. Lambda-cyhalothrin also repels, which is what makes it a shield: bugs turn away from the band instead of crossing it.",
     "body": "It reaches the same kind of channel in us, but far less happens. Mammals are warmer and much bigger, our sodium channels bind pyrethroids poorly, and the liver splits the molecule at its ester bond and clears it. Pure lambda-cyhalothrin is moderately toxic if swallowed (rat oral LD50 about 56 to 79 mg/kg); the tank mix is 0.015% to 0.06%. Contact can irritate skin, eyes and nose. Cats clear pyrethroids more slowly than dogs. Very toxic to fish and bees.",
     "label": ["Outside, sprays are spot or crack-and-crevice only, with these exceptions: soil and plants, a band up to 7 ft out from the base of the house, up the foundation to 2 ft, the underside of eaves, soffits, doors and windows that rain can’t reach, and a 1-inch band around doors and windows.",
               "No spraying in rain, and not when wind is over 15 mph.",
               "Group 3A. The label suggests rotating groups when resistance shows up; Tandem is where our plan brings in a second group."]},
    {"id": "alpine-wsg", "name": "Alpine WSG", "maker": "BASF", "kind": "Sword",
     "facts": [("Active", "Dinotefuran 40%"), ("Class", "Neonicotinoid, IRAC Group 4A"),
               ("Form", "Water-soluble granule"), ("Signal word", "Caution"),
               ("Label rate", "10 to 30 g per gallon per 1,000 sq ft, by pest (1 tablespoon is about 10 g)"),
               ("Where we use it", "Inside: cracks, crevices, voids and spot treatments")],
     "why": "Our inside product. Bugs can’t detect it, so they walk straight through it and carry it back to where they hide. It dissolves completely and dries clear. The EPA gave dinotefuran Reduced Risk status for public health use.",
     "bug": "Dinotefuran locks onto the nicotinic acetylcholine receptors in the insect’s central nervous system and keeps the nerve switched on. Ants and roaches that touch it or eat it pass it to others before they die.",
     "body": "Neonicotinoids barely bind our version of that receptor. Nicotine carries a positive charge at body pH, which fits the mammal receptor; dinotefuran stays uncharged and has a nitro tip that fits the insect receptor instead. Rat oral LD50 is about 2,450 mg/kg, which is low toxicity, and rats clear 88% or more of a dose in their urine. Highly toxic to bees.",
     "label": ["Dinotefuran dissolves easily in water and the label warns it can reach groundwater. Keep it out of drains and off soil that drains to water."]},
    {"id": "taurus", "name": "Taurus SC", "maker": "Control Solutions", "kind": "Sword",
     "facts": [("Active", "Fipronil 9.1%, the same active as Termidor"), ("Class", "Phenylpyrazole, IRAC Group 2B"),
               ("Form", "Suspension concentrate"), ("Signal word", "Caution"),
               ("Label rate", "0.8 fl oz per gallon (0.06%)"),
               ("Where we use it", "Outside: 1 ft up and 1 ft out where the ground meets the foundation")],
     "why": "The first treatment any time a customer mentions ants. Ants can’t detect fipronil, so foragers walk through the band, carry it home and spread it through the colony.",
     "bug": "Fipronil blocks the chloride channels that calm insect nerves, both the GABA-gated ones and the glutamate-gated ones. The nerves can’t switch off and the insect dies from overexcitement. It works slowly enough that an ant makes it home first.",
     "body": "Fipronil binds insect GABA channels much more tightly than ours, and glutamate-gated chloride channels don’t exist in mammals at all. Pure fipronil is moderately toxic if swallowed (rat oral LD50 97 mg/kg), and it lingers in body fat, so it leaves the blood slowly. Sunlight breaks it down into fipronil-desulfinyl, which is 9 to 10 times more active at the mammal channel than fipronil itself. Very toxic to fish and water insects, and dangerous to bees.",
     "label": ["Two applications a year, at most. The label caps it at two a year at 0.06%. (A newer label allows four a year at half strength, 0.03%.)",
               "Indoors, only into wall voids.",
               "No treatments while it’s raining. Doors and windows next to the band stay shut while spraying."]},
  ]),
  ("next", "Next to buy", "", [
    {"id": "bifen", "name": "Bifen L/P granules", "maker": "Control Solutions", "kind": "Shield",
     "facts": [("Active", "Bifenthrin 0.2% on sand"), ("Class", "Pyrethroid, IRAC Group 3A"),
               ("Form", "Granule, spread with a spreader"), ("Signal word", "Caution"),
               ("Label limit", "No more than 0.4 lb active (200 lb of product) per acre per year"),
               ("Where we use it", "Lawn and mulch beds around the house")],
     "why": "Puts bifenthrin into the soil and thatch of the yard and beds, where a spray doesn’t reach. Labeled for ants, fleas, ticks, chinch bugs, mole crickets and other lawn pests.",
     "bug": "Same as every pyrethroid: holds the sodium channels in the nerves open. The granules release bifenthrin as they’re watered in.",
     "body": "Pure bifenthrin is moderately toxic to rats if swallowed (oral LD50 53 to 210 mg/kg) and low through the skin (over 2,000 mg/kg). The granule is 0.2% active and almost all sand. Mammals break bifenthrin’s ester bond quickly; fish can’t, which is why it’s highly toxic to fish. Very highly toxic to bees. It binds tightly to soil, but soil that washes off can carry it into water.",
     "label": ["At rates over 0.34 lb active per acre, water it in right away."]},
    {"id": "delta-dust", "name": "Delta Dust", "maker": "Envu (formerly Bayer)", "kind": "Shield",
     "facts": [("Active", "Deltamethrin 0.05%"), ("Class", "Pyrethroid, IRAC Group 3A"),
               ("Form", "Waterproof dust, applied with a hand duster"),
               ("Where we use it", "Wall voids, weep holes, cracks, and around pipes and drains")],
     "why": "For the places a liquid can’t reach or would soak in. It doesn’t clump or absorb moisture, so it keeps working in damp spots, and it lasts up to 8 months left undisturbed.",
     "bug": "The dust sticks to legs and body as a bug walks through it. Deltamethrin then works like every pyrethroid, holding the nerve’s sodium channels open.",
     "body": "How toxic deltamethrin is if swallowed depends on what it’s carried in: rat oral LD50 is about 30 mg/kg in oil and far higher in other carriers. Very little gets through skin, and what does leaves the body within a day. At 0.05% the dust is very dilute. Don’t breathe it while dusting."},
    {"id": "fastcap", "name": "Onslaught FastCap", "maker": "MGK", "kind": "Shield",
     "facts": [("Active", "Esfenvalerate 6.4%, prallethrin 1.6%, piperonyl butoxide (PBO) 8.0%"),
               ("Class", "Pyrethroids, IRAC Group 3A, plus a synergist"),
               ("Form", "Microencapsulated concentrate"), ("Signal word", "Caution"),
               ("Label limit", "Check the retreatment interval on your label (label versions differ)"),
               ("Where we use it", "The first reservice request, inside and out")],
     "why": "Prallethrin knocks bugs down fast, the esfenvalerate capsules keep killing after that, and PBO shuts down the enzymes bugs use to break pyrethroids down. A customer who calls for a reservice needs to see dead bugs right away.",
     "bug": "Both actives hold the sodium channels in the nerves open. PBO blocks the bug’s P450 enzymes, its main way of breaking down pyrethroids, which helps against bugs that have built up resistance.",
     "body": "Esfenvalerate is a pyrethroid even though its name doesn’t end in <span class=\"nw\">“-thrin”</span>. It’s moderately toxic to rats if swallowed (oral LD50 88.5 mg/kg). PBO slows pyrethroid breakdown in mammals too, so wear the gear the label calls for. Contains petroleum distillates.",
     "label": ["Don’t fog it or use it as a space spray."]},
    {"id": "niban", "name": "Niban granular bait", "maker": "Nisus", "kind": "Bait",
     "facts": [("Active", "Orthoboric acid 5%"), ("Class", "Boric acid, IRAC Group 8D"),
               ("Form", "Weather- and moisture-resistant granular bait"), ("Signal word", "Caution"),
               ("Where we use it", "Scattered along the perimeter and in beds where ants trail")],
     "why": "Ant bait. Workers carry it home as food. Also labeled for carpenter ants, roaches, crickets, earwigs, silverfish, snails and slugs. Not for fire ants.",
     "bug": "Boric acid is a stomach poison. It damages the gut and the insect starves over 3 to 10 days, slow enough for workers to feed it to the colony. It also scratches the waxy outer coat.",
     "body": "Low toxicity to people (EPA Toxicity Category III), barely absorbed through unbroken skin, and practically nontoxic to birds and fish. The bait is only 5% boric acid."},
    {"id": "wasp-freeze", "name": "Wasp-Freeze II", "maker": "BASF", "kind": "Shield",
     "facts": [("Active", "Prallethrin 0.1%"), ("Class", "Pyrethroid, IRAC Group 3A"),
               ("Form", "Aerosol, jet spray"), ("Signal word", "Caution"),
               ("Where we use it", "Outdoors, attics and crawl spaces only")],
     "why": "Reaches a nest from 15 ft away and knocks wasps down on contact. Labeled for bees, hornets, yellowjackets, wasps and spiders. Rated to 49,300 volts, so it can be used near electrical.",
     "bug": "Prallethrin is a fast-knockdown pyrethroid: it hits the nerve sodium channels within seconds.",
     "body": "The can is 99.9% carrier, mostly petroleum distillate. Swallowed, it can be fatal if it gets into the airways. Flammable aerosol. The original Wasp Freeze used d-trans allethrin and phenothrin; Wasp-Freeze II uses prallethrin."},
    {"id": "contrac", "name": "Contrac All-Weather Blox", "maker": "Bell Laboratories", "kind": "Bait",
     "facts": [("Active", "Bromadiolone 0.005%"), ("Class", "Second-generation anticoagulant"),
               ("Form", "Wax block with a bittering agent (denatonium benzoate)"), ("Signal word", "Caution"),
               ("Where we use it", "Inside locked bait stations, staked down")],
     "why": "For mice and rats. One night’s feeding can be a lethal dose, and dead rodents start showing up 4 or 5 days after feeding starts. Kills warfarin-resistant Norway rats.",
     "bug": "Bromadiolone blocks vitamin K epoxide reductase, the enzyme that recycles vitamin K. Without it the liver can’t make clotting factors II, VII, IX and X, and the rodent bleeds internally.",
     "body": "A rodent is a mammal, so nothing in the chemistry protects us: bromadiolone works the same way in a dog, a cat or a person. Safety comes from the low dose in the block, the locked station and the bittering agent. Rats die at about 1.1 mg/kg; estimates for dogs start around 8 mg/kg. Signs show up a day or more after eating. Vitamin K1 is the antidote, so any pet that gets into bait goes to the vet right away. Owls and hawks that eat poisoned rodents can be poisoned too.",
     "label": ["Outside and above ground, bait goes in tamper-resistant stations, and the stations must be secured so they can’t be moved.",
               "No farther than 100 ft from a building. No baiting into burrows, and no scattering loose bait."],
     "extra": ("Bait stations", "Buy plain locking stations and stake them into the ground. A stake meets the label’s requirement that the station be secured. Weighted stations with a concrete block in the base cost about $31 to $63 each online, against about $9 to $10 for a plain locking mouse station (Dec 2026). That’s three to seven times the price per station so the tech can skip staking it, and it isn’t worth the money.")},
  ]),
  ("third", "Third round", "", [
    {"id": "tandem", "name": "Tandem", "maker": "Syngenta", "kind": "Shield + sword",
     "facts": [("Active", "Thiamethoxam 11.6%, lambda-cyhalothrin 3.5% (microencapsulated)"),
               ("Class", "Neonicotinoid 4A plus pyrethroid 3A"),
               ("Form", "Capsule suspension"), ("Signal word", "Caution"),
               ("Where we use it", "Same places as Demand, for the three regular visits after a first reservice request")],
     "why": "Shield and sword together. The lambda-cyhalothrin repels and kills on contact like Demand, and the thiamethoxam adds a second mode of action that bugs can’t detect. This is where we change groups when a house keeps having activity.",
     "bug": "Inside the insect, thiamethoxam is converted to clothianidin, which switches on the nicotinic receptors in the nerves. The lambda-cyhalothrin works on the sodium channels, as in Demand.",
     "body": "Thiamethoxam is low in toxicity to rats if swallowed (oral LD50 1,563 mg/kg). Rats absorb it fast and clear it mostly in their urine; about 10% of a dose becomes clothianidin. Like other neonicotinoids it binds the mammal receptor poorly. The lambda-cyhalothrin half is covered under Demand. Highly toxic to bees."},
    {"id": "onslaught", "name": "Onslaught", "maker": "MGK", "kind": "Shield",
     "facts": [("Active", "Esfenvalerate 6.4%"), ("Class", "Pyrethroid, IRAC Group 3A"),
               ("Form", "Microencapsulated concentrate"), ("Signal word", "Caution"),
               ("Label rate", "0.5 to 1 fl oz per gallon"),
               ("Where we use it", "Inside and out: surface, spot, crack-and-crevice and wall void treatments")],
     "why": "The long-lasting half of FastCap on its own, without the knockdown agent or the PBO. It can go on any surface water won’t stain.",
     "bug": "Esfenvalerate holds the sodium channels in the nerves open. The capsules release it slowly, which is where the long residual comes from.",
     "body": "Esfenvalerate is moderately toxic to rats if swallowed (oral LD50 88.5 mg/kg). Contains a small amount of petroleum distillate.",
     "label": ["Dilute in water only, never oil."]},
    {"id": "nyguard", "name": "NyGuard IGR", "maker": "MGK", "kind": "Growth regulator",
     "facts": [("Active", "Pyriproxyfen 10%"), ("Class", "Juvenile hormone mimic, IRAC Group 7"),
               ("Form", "Concentrate, tank mixed with a spray"),
               ("Where we use it", "Roach jobs: German, Asian and brown-banded roaches")],
     "why": "Stops the next generation instead of killing the roaches you see: young roaches can’t become breeding adults, egg laying drops, and fewer eggs hatch. It goes in the tank with a spray that kills the adults.",
     "bug": "Pyriproxyfen mimics juvenile hormone, the signal that keeps an insect young. Present at the wrong time, it keeps nymphs from making the final molt into adults that can breed, and leaves deformed adults.",
     "body": "Mammals don’t use juvenile hormone, so there’s nothing in us for it to act on. Practically nontoxic to mammals, birds and adult bees; lab animals only show liver effects at doses above 5,000 mg/kg. Highly toxic to fish."},
    {"id": "advion", "name": "Advion gel", "maker": "Syngenta", "kind": "Bait",
     "facts": [("Active", "Indoxacarb: 0.05% in the ant gel, 0.6% in the cockroach gel"),
               ("Class", "Oxadiazine, IRAC Group 22A"), ("Form", "Gel bait in a syringe"),
               ("Ant gel amounts", "Spots of 0.1 to 1 g (about ¼ inch), or lines ⅛ inch wide and 2 to 3 inches long"),
               ("Where we use it", "On ant trails, and in the cracks and hinges where roaches hide")],
     "why": "A non-repellent bait. The kill is delayed, so ants carry it back to the colony. Roaches go home to die, and the roaches that eat them get a dose too.",
     "bug": "Indoxacarb is a pro-insecticide. Enzymes in the insect’s gut convert it to its active form, which blocks the sodium channels in the nerves. The insect stops feeding, becomes paralyzed and dies.",
     "body": "Mammals make that conversion much less efficiently and break indoxacarb down other ways. Rat oral LD50 is about 1,730 mg/kg for males, which is low; female rats are more sensitive. Highly toxic to bees.",
     "label": ["Don’t put gel where a residual spray just went, and don’t spray over gel. A shield on top of a bait keeps bugs from eating it.",
               "The cockroach gel label says not to treat areas that children and pets can easily reach."]},
    {"id": "alpine-pt", "name": "Alpine PT (pressurized can)", "maker": "BASF", "kind": "Sword",
     "facts": [("Active", "Dinotefuran 0.5%"), ("Class", "Neonicotinoid, IRAC Group 4A"),
               ("Form", "Aerosol (acetone and dimethyl ether propellant)"), ("Signal word", "Caution"),
               ("Where we use it", "Inside: straight into cracks, crevices and voids")],
     "why": "Ready to use, with no mixing: it goes straight into a crack or void. Same non-repellent chemistry as Alpine WSG. Labeled for ants including carpenter, fire and pharaoh ants, roaches, stink bugs and more. Buy PT Alpine Pressurized Insecticide (EPA Reg. <span class=\"nw\">499-531</span>); the Flea &amp; Bed Bug and Fly Bait cans are different products.",
     "bug": "Same as Alpine WSG: dinotefuran keeps the insect’s nicotinic receptors switched on.",
     "body": "Dinotefuran is covered under Alpine WSG. The can itself is an extremely flammable aerosol, causes serious eye irritation, and the vapor can cause drowsiness or dizziness. Toxic to honey bees."},
  ]),
]

PRODUCT_PLAN = [
  ("First service", "Demand or Taurus. With no ants we lean toward Demand. If ants come up, the first treatment is Taurus."),
  ("Every regular visit after that", "Demand. We stick with what works instead of switching products by season."),
  ("First reservice request", "The reservice gets Onslaught FastCap."),
  ("The next three regular visits", "Tandem instead of Demand. Watch how many reservices come in over those three visits, then go back to Demand."),
]

# /products, the learner layer (Dec 10 2026): for a new tech or sales rep, or someone starting a pest business.
# Each product gets a one-line plain version and how to apply it; the chemistry folds away under it.
PRODUCT_LEARN = {
  "demand": ("The spray that goes around the outside of the house on regular visits. It keeps bugs out.",
             "Mix it in a pump or backpack sprayer at the label rate. Spray a band on the soil and mulch out from the foundation, up the foundation about 2 ft, the underside of the eaves, and a thin line around doors and windows. Not in the rain."),
  "alpine-wsg": ("The inside spray. Bugs can’t tell it’s there, so they carry it back to where they hide.",
                 "Dissolve it in water in a hand sprayer. Use low pressure and a narrow stream into cracks and crevices: along baseboards, under sinks, behind appliances, around door frames and into voids. Spot treatments, not wall-to-wall spraying."),
  "taurus": ("The ant product. It’s the first treatment any time ants come up, and it can only go down twice a year.",
             "Mix 0.8 fl oz per gallon. Spray a coarse, low-pressure band 1 ft up the foundation and 1 ft out on the ground, all the way around the house. Keep doors and windows shut while you spray, and don’t spray in the rain."),
  "bifen": ("Granules for the lawn and flower beds.",
            "Load a broadcast spreader and walk the lawn and beds at the label rate, then water it in. Keep granules off driveways and sidewalks, and sweep stray ones back onto the grass."),
  "delta-dust": ("A waterproof dust for the gaps and voids a spray can’t reach.",
                 "Use a bulb or bellows duster. A light puff leaves a thin coat in a weep hole, crack or wall void. Too much dust and bugs walk around it instead of through it."),
  "fastcap": ("The callback spray. It kills fast, so the customer sees results the same day.",
              "Mix it like any concentrate and treat where the customer is seeing activity, inside and out. Retreat only as often as your label allows, and never as a fog."),
  "niban": ("Ant bait in granules.",
            "Scatter it lightly along the foundation and in beds where ants are trailing. Don’t spray over it or right next to it, or the ants won’t take it."),
  "wasp-freeze": ("The can for wasp nests.",
                  "Stand back, up to 15 ft, and soak the nest. Late in the day works best, when most of the wasps are home. Outdoors, in attics and in crawl spaces only."),
  "contrac": ("Rodent bait blocks that go inside locked stations.",
              "Slide the blocks onto the rods inside a locking station, lock it, and stake it down along a wall where rodents travel. Check every station on every visit and replace bait that’s been eaten or has gone bad."),
  "tandem": ("Our step-up spray when a house keeps calling us back.",
             "It goes on the same places as Demand. We use it for the three regular visits after a first reservice request, then go back to Demand."),
  "onslaught": ("A long-lasting spray without the fast knockdown of FastCap.",
                "Mix 0.5 to 1 fl oz per gallon, in water only. Spray surfaces, cracks and crevices, or inject it into wall voids."),
  "nyguard": ("Birth control for roaches. It goes in the tank with your roach spray.",
              "Add it to the sprayer along with the product that kills the adults, at the label rate, and treat roach areas as usual."),
  "advion": ("Gel bait for ants and roaches.",
             "Put small dots, about ¼ inch, or short lines on ant trails and in the cracks and hinges where roaches hide. Several small placements work better than one big glob. Never on a surface you just sprayed."),
  "alpine-pt": ("The same chemistry as Alpine WSG, ready to use in a can.",
                "Put the straw tip right into the crack or void and give it a short burst. It’s flammable, so keep it away from pilot lights and open flames."),
}

PRODUCT_TERMS = [
  ("Active ingredient", "The chemical that does the work. The percentage on the label is how much of the product it makes up."),
  ("Repellent", "A product bugs notice and avoid. We call it a shield."),
  ("Non-repellent", "A product bugs can’t detect, so they walk through it and carry it home. We call it a sword."),
  ("Residual", "How long a product keeps working after it dries."),
  ("Mode of action", "How a product kills. Products are sorted into numbered groups by mode of action (IRAC groups); products in the same group kill the same way."),
  ("Signal word", "The hazard of the product as sold, printed on the front of the label: Caution is the lowest, then Warning, then Danger."),
  ("LD50", "The dose that kills half of the test animals, in milligrams per kilogram of body weight. A higher number means less toxic."),
  ("Crack-and-crevice", "Treating into gaps and seams with a narrow stream or a straw tip, instead of spraying open surfaces."),
  ("Perimeter band", "The strip treated around the outside of the house, on the ground and up the foundation."),
  ("Bait", "Food mixed with a slow-acting active. Bugs eat it and carry it back to the nest."),
  ("Reservice", "A free trip back between regular visits when a customer is still seeing bugs."),
  ("The label", "The legal instructions printed on the product. It sets where, how much and how often you can apply it. The label is the law."),
]

PRODUCT_START = [
  ("Buy these first", "Demand CS, Alpine WSG and Taurus SC. Demand covers the outside, Alpine covers the inside, and Taurus handles ants. Add the rest as the work calls for it."),
  ("Get licensed", "You need a state license to apply pesticides for pay, and many of these products are sold only to licensed applicators. Check with your state’s pesticide agency before your first job."),
  ("Basic gear", "A pump or backpack sprayer for each product you mix, so one doesn’t contaminate the other. A bulb or bellows duster. A broadcast spreader. Locking bait stations and stakes. Gloves, eye protection and long sleeves, plus anything else the label calls for."),
  ("Read every label", "Before you use a product the first time, read the whole label: rates, where it can and can’t go, how often, and what to wear. The numbers on this page come from the labels, but the label on your container is the one that counts."),
  ("The job itself", "Find out what the customer is seeing and where. Treat the outside with a shield, treat inside where there’s activity, bait where sprays don’t fit, and come back on schedule. If a customer is still seeing bugs between visits, go back out."),
]
