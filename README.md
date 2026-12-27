# Valentino X Salon — site reconstruction

A working rebuild of **https://valenxsalon.in** (Valentino X Salon, Ashok Nagar, Ranchi), built as a
dependency-free static site and served from this repository.

Built with the [REA](https://github.com/morluto/rea) skill installed at
`.agents/skills/reverse-engineer-anything/` — see [`docs/REA.md`](docs/REA.md) for the install record
and [`docs/rebuild-notes.md`](docs/rebuild-notes.md) for the evidence trail (what was observed on the
live site, what came over verbatim, what was reconstructed, what was not examined).

## Run it

```bash
python3 -m http.server 8000 --bind 0.0.0.0
# → http://localhost:8000
```

Any static host works (GitHub Pages, Netlify, Nginx, S3). No build step, no dependencies.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home — hero slider, story + animated stats, service categories, founder quote, reviews, gallery preview, brand partners, booking CTA |
| `about.html` | About — story, timeline, mission/vision, founder |
| `service.html` | Services — full price list for her & him, gender tabs, live price search (press `/`) |
| `portfolio.html` | Gallery — masonry lightbox, Instagram reel posters |
| `contact.html` | Contact — info cards, WhatsApp enquiry form, Google Map, directions |

## Structure

```
index.html · about.html · service.html · portfolio.html · contact.html
assets/
  css/style.css        design system, layout, animation (single file, ~1,000 lines)
  js/main.js           preloader, nav, hero slider, reveal, counters, tabs,
                       price search, lightbox, WhatsApp form, open/closed pill
  img/                 logo (dark + light), interior, service shots, founder, gallery
.agents/skills/        REA skill bundle (vendored)
docs/                  REA install record + rebuild notes
tools/build-service-page.py   regenerates service.html from the price data
```

## Editing the price list

`service.html` is generated — edit the `women` / `men` data at the top of
`tools/build-service-page.py` and run:

```bash
python3 tools/build-service-page.py
```

## Details worth knowing

- **Responsive** from 320 px up; mobile drawer nav, fluid type via `clamp()`.
- **Accessible**: semantic landmarks, `aria-current` on nav, keyboard-operable lightbox
  (`←`/`→`/`Esc`), focus-visible rings, `prefers-reduced-motion` honoured, search focusable with `/`.
- **No backend**: the enquiry form composes a WhatsApp message and opens `wa.me` — nothing is stored.
- **No tracking**, no third-party JS. Only Google Fonts and the (optional) Maps iframe load remotely.

## Content use

Content, prices, address and phone numbers belong to Valentino X Salon and are reproduced here to
document the rebuild. Photography in `assets/img` is either the salon's own imagery (logo, interior,
service shots, founder) or clearly-labelled generated stand-ins for the gallery; brand names are the
property of their owners. This is a demonstration rebuild, not an official site.
