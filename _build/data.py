"""Generator for the All Season static pages. Writes plain HTML into the repo."""
from urllib.parse import quote
import json, os

import os
OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://www.allseasonpestllc.com"
PHONE_DISPLAY = "870-919-7114"
PHONE_E164 = "+18709197114"
EMAIL = "gmail@allseasonpestllc.com"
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

NAV = [("/", "Home"), ("/services", "Services"), ("/about", "About"), ("/demo", "3D demo"), ("/contact", "Contact")]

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

NOT_OFFERED = ["Termites", "Bed bugs", "Mosquitoes", "Weed control", "Moles", "Snakes", "Skunks", "Squirrels"]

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
    ("spider-eggsac", "Wolf spider with egg sac", "Found inside on the floor", "Wolf spider carrying an egg sac across a floor"),
    ("spider-patio", "Patio hunter", "Out in the sun on concrete", "Wolf spider on a concrete patio"),
    ("spider-brick", "Corner dweller", "Tucked into the brick", "Spider tucked into the corner of a brick wall"),
    ("spider-banded", "Banded legs", "Resting on light brick", "Spider with banded legs on light brick"),
    ("spider-night", "Night crawler", "On the sidewalk after dark", "Wolf spider on a sidewalk at night"),
    ("spider-jar", "Brown recluse", "Caught in a jar", "Brown recluse caught on the inside of a jar lid"),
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
                   {"@type": "AdministrativeArea", "name": "Craighead County, AR"}],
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

def _town(slug, town, extra):
    return {"slug": slug, "svc": "general-pest", "nav": town, "town": town,
     "title": f"Pest Control in {town}, AR | All Season Pest Control",
     "desc": f"Mobile pest control for homes in {town}, AR. Spiders, ants, wasps, rodents, ticks and fleas, and German roaches. Book by text: 870-919-7114.",
     "h1": f"Pest control in {town}",
     "lead": f"We come to homes in {town}. {extra} Book by text or email, and we’ll set up a time.",
     "photo": ("truck-day", f"All Season Pest Control truck on a service call near {town}", [1012], 1012, 750),
     "sections": [
       ("General pest", "Ants, spiders, wasps, crickets and other common bugs. We treat the foundation, the eaves and the yard every two months, with free re-services between visits."),
       ("Also available", '<ul><li><a href="/rodent-control">Rodents</a></li><li><a href="/tick-and-flea-control">Ticks and fleas</a></li><li><a href="/german-roach-control">German roaches</a></li></ul>'),
       ("Booking", f"Text 870-919-7114 or email gmail@allseasonpestllc.com with your address in {town} and what you’re seeing. A photo helps."),
     ]}

SPAGES += [_town("lake-city", "Lake City", "It’s part of our regular route out of Jonesboro."),
           _town("brookland", "Brookland", "It’s just up the road from Jonesboro and part of our regular service area."),
           _town("paragould", "Paragould", "It’s part of our regular service area."),
           _town("bono", "Bono", "It’s part of our regular service area.")]
