# allseasonpestllc.com

Static site for All Season Pest Control, deployed on Vercel. No build step.

- `index.html`, `services.html`, `about.html`, `contact.html`, `404.html`: the pages (Vercel serves them at `/`, `/services`, `/about`, `/contact`)
- `tour/`: the 3D house tour, served at `/tour` (add `?stats` to the address to see the frame-rate readout)
- `css/site.css`, `js/site.js`: shared styles and script for the main pages
- `img/`: logo, icons, social preview image; `img/photos/`: job photos (metadata stripped)
- `fonts/`: Geist and Geist Mono for the site, Barlow for the 3D tour, all self-hosted (SIL Open Font License, see `fonts/OFL-*.txt`)

Booking is by text (870-919-7114) or email (gmail@allseasonpestllc.com). There is no form backend.
