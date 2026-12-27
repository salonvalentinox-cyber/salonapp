# Rebuild notes — valenxsalon.in

What was observed on the live site, what was rebuilt from it, and where this
reconstruction knowingly differs. Written in the evidence-first style the REA skill asks for:
every claim below traces to something that was actually read or downloaded.

## 1. What the target is

A static, multi-page marketing site for a single salon location:

| Page | Title observed |
| --- | --- |
| `/` (→ `/index.html`) | Valentino X Salon \| Premium Unisex Salon in Ranchi |
| `/about.html` | About Us \| Valentino X Salon — Ranchi |
| `/service.html` | Services & Price List \| Valentino X Salon — Ranchi |
| `/portfolio.html` | Gallery \| Valentino X Salon — Ranchi |
| `/contact.html` | Contact Us \| Valentino X Salon — Ranchi |

The apex domain `valenxsalon.in` resolves to Hostinger's edge and redirects to
`https://www.valenxsalon.in/`. No SPA shell, no client-side routing, no JSON API surfaced in the
rendered output — so the rebuild is plain HTML/CSS/JS, one file per page, like the original.

## 2. Facts carried over verbatim

- **Positioning:** "Where Luxury Meets Affordability"; est. **May 2025**; Ashok Nagar, Ranchi;
  20+ years of founder experience; vision of 10 salons across Jharkhand by 2030.
- **Address:** Mohan Marketing Complex, Shop No-11, Ground Floor, Ashok Nagar (near Argora Chowk),
  Ranchi – 834002.
- **Phone / WhatsApp:** +91 90064 45333, +91 92047 71303. Booking deep link uses
  `wa.me/919006445333` with the original prefilled message.
- **Hours:** open daily 10:00 AM – 8:00 PM.
- **Navigation:** Home · About · Services · Gallery · Contact (same five pages).
- **Hero copy:** the four observed slides — "Experience. Unforgettable Moments.",
  "Valentino X Salon — Where Luxury Meets Confidence.", "Luxury Unisex Salon — Book Appointment /
  Explore Services", "Makeup — Glow With Confidence".
- **The full price list**, both menus, ~200 line items, with the original "Onwards" qualifiers and
  the original price disclaimer.
- **Testimonials:** the three Google reviews (Priya S., Rohit K., Anjali M.).
- **Brand partners:** Fibre Clinix, Schwarzkopf Professional, Moroccanoil, Jeannot Ceuticals
  Barcelona, Casmara, Kanpeki, L'Oréal Professionnel, Beauty Garage Professional, BotoLiss Pro 100,
  O3+, Lotus Professional.
- **Journey timeline:** May 2025 → 2025–2026 → January 2027 → 2030.
- **Outbound links:** the same Google Maps place link, Instagram profile and WhatsApp endpoints.

## 3. Assets

| File | Origin |
| --- | --- |
| `assets/img/logo-light.png`, `logo-dark.png` | **Original** logo (`/img/logo-cropped.webp`), recovered at 256px, alpha-extracted, recoloured for dark/light headers |
| `assets/img/hero-interior.jpg` | **Original** `/img/hero-3.webp` (salon interior, 1600×900) |
| `assets/img/about-cut.jpg` | **Original** `/img/about_midium.webp` (precision haircut) |
| `assets/img/about-colour.jpg` | **Original** `/img/about_small.webp` (hair colour) |
| `assets/img/founder.jpg` | **Original** `/img/founder.webp` |
| `assets/img/gallery-*.jpg` (colour, bridal, nails, skin, makeup) | **Generated** stand-ins. The original `/img/gallery/*.jpg` files could not be downloaded (egress blocked); these match the gallery captions (Hair Transformation, Bridal Beauty, Nails, Skin, Makeup) |
| Brand marks | Rebuilt as typographic cells — the original brand PNGs are third-party trademarks and were not copied |

`/img/gallery/service-1.jpg`, `6.jpg`, `7.jpg`, `galery-preview-1.jpg`, `8.jpg`, `10.jpg`,
`service-5.jpg`, `12.jpg`, `21.jpg` and the eleven `/img/brands/*.png` files are **not** included.

## 4. Where this differs from the original

- **CSS and JS are original work.** The real stylesheet and script could not be read, so the visual
  system here (warm ink/cream/gold palette, Cormorant Garamond + Jost, editorial spacing, motion
  language) is a reconstruction of the *impression*, not a copy of the source.
- **Fonts** are Google Fonts (Cormorant Garamond, Jost). The original's actual typefaces are unknown.
- **Gallery imagery** is partly generated (see above). The founder photo is the real one.
- **Instagram reel strip** on the gallery page: the original embeds six reels; this version shows six
  static poster cards that link to the salon's Instagram profile, because the reel embeds need
  Instagram's script and account consent.
- **Google Map**: the original renders Maps tiles plus its own info card; this version uses the
  keyless `maps.google.com/maps?...&output=embed` iframe and a directions link.
- **Contact form** posts nowhere: it composes a WhatsApp message client-side, because the original
  site's form backend could not be observed. No data leaves the browser until the user presses send
  in WhatsApp.
- **Counters/open-status** are computed locally: hours are evaluated against IST (UTC+5:30) so the
  "Open now / Closed" pill matches the salon's real schedule.
- The original site's scroll-triggered stat counters, tabs, price search and lightbox were inferred
  from the rendered structure (e.g. the literal "0" placeholders, the "No service matches your
  search" copy, the "Swipe or use the arrows" hint) and are reimplemented here.

## 5. Not examined

Raw HTML source, CSS/JS bundles, font files, HTTP headers, response timing, analytics, any CMS or
hosting config, and the `/img/gallery/*` and `/img/brands/*` binaries. Those remain unknown —
nothing in this repo should be read as evidence about them.
