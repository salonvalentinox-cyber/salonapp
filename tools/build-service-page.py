#!/usr/bin/env python3
"""Builds service.html (the price list page) for the Valentino X Salon reconstruction.

Usage:  python3 tools/build-service-page.py     # writes ./service.html
Edit the `women` / `men` lists below to change prices or add services.
"""
import html

# ---------------------------------------------------------------- data
O = "Onwards"  # badge

women = [
    dict(id="hair", title="Hair Cutting &amp; Styling",
         blurb="Precision cuts, blow dry &amp; smoothing treatments",
         items=[("Hair Cut (With Wash &amp; Blow Dry)", "700"), ("Girls (Below 5 Years)", "300"),
                ("Hair Trimming (With Wash &amp; Blow Dry)", "450"), ("Fringes / Flicks", "300"),
                ("Wash &amp; Blow Dry", "500", O), ("Ironing", "600", O), ("Wringlets Curls", "300"),
                ("Wash &amp; Plain Dry", "300"), ("Premium Shampoo &amp; Conditioner", "300"),
                ("Scalp Scrub", "On Request"), ("Keratin Treatment", "3,500", O),
                ("Smoothing / Straightening", "3,000", O), ("Botox Treatment", "4,000", O),
                ("Nanoplastia", "4,500", O)]),
    dict(id="colour", title="Hair Colour",
         blurb="Global colour, highlights &amp; colour care",
         items=[("Root Touch Up", "1,000"), ("Root Touch Up (Ammonia Free)", "1,200"),
                ("Colour Cleaning", "1,200", O), ("Highlights (Global)", "5,000", O),
                ("Global Colour", "3,500", O), ("Creative Colour", "5,000", O),
                ("Extra Length", "1,200"), ("Plex In Colour", "800"), ("Olaplex In Colour", "1,200")]),
    dict(id="spa", title="Hair Spa &amp; Treatments",
         blurb="Repair, nourish &amp; restore rituals",
         items=[("L’Oréal Hair Spa", "1,000", O),
                ("Scalp Ritual (Anti-Dandruff / Anti-Hair Fall)", "1,800", O),
                ("Intense Repair Treatment — Premium Ritual", "3,000", O),
                ("Premium Moroccan Spa", "3,000", O), ("Plex Treatment", "2,500", O),
                ("Hydra Lock Anti-Frizz Treatment", "2,000", O), ("Vitamin O Colour Lock", "1,000", O)]),
    dict(id="skin", title="Skin &amp; Facials",
         blurb="Clean-ups, facials &amp; head massage",
         groups=[("Facials &amp; Clean-Ups", [
             ("Body Polishing", "3,500", O), ("Power Brightening Top-Up Mask", "500"),
             ("Anti-Tan Clean Up", "1,200"), ("Premium Clean Up", "1,000"),
             ("Vita C Facial (Lakmé)", "1,800"), ("Perfect Radiance Facial (Lakmé)", "2,500"),
             ("Gold / Diamond Facial", "2,000"), ("Anti-Ageing Facial", "2,800"),
             ("O3+ Age Lock Facial", "3,500"), ("Fruit Facial", "1,200"),
             ("Korean Glass Shine Facial", "3,500"), ("Sensi-Calm Facial", "2,200"),
             ("Luxury Facial", "3,500"), ("Bride Ritual Facial", "4,500"),
             ("Casmara Luxury Facial", "6,000")]),
             ("Oil Head Massage", [("Dry", "300"), ("Coconut Oil", "400"),
                                   ("Almond Oil", "500"), ("Olive Oil", "600")])]),
    dict(id="threading", title="Threading &amp; Waxing",
         blurb="Threading, bleach, waxing",
         groups=[("Threading", [("Eyebrows", "50"), ("Upper Lip / Lower Lip / Chin", "50"),
                                ("Neck", "70"), ("Side Locks", "70"), ("Full Face Threading", "250")]),
                 ("Bleach", [("Forehead", "50"), ("Face &amp; Neck", "600"),
                             ("Full Hand", "700"), ("Full Leg", "800")]),
                 ("Waxing", [("Forehead", "250"), ("Arms (Half / Full)", "350 / 500"),
                             ("Legs (Half / Full)", "500 / 700"), ("Full Face", "500"),
                             ("Jaw Line", "250"), ("Side Locks", "300"), ("Under Arms", "200"),
                             ("Lower Lip", "100"), ("Upper Lip", "100"),
                             ("Half Back / Half Front", "400"), ("Full Back / Full Front", "700"),
                             ("Full Body Wax", "2,500"), ("Brazilian Intimate Wax", "2,000")])]),
    dict(id="nails", title="Nails — Manicure &amp; Pedicure",
         blurb="Classic, aroma &amp; crystal nail care",
         items=[("Classic Manicure / Pedicure", "400 / 600"),
                ("Aroma Manicure / Pedicure", "700 / 800"),
                ("Crystal Manicure / Pedicure", "800 / 950"), ("Hand / Foot Massage", "400"),
                ("Nail Cut / Filing", "100"), ("Nail Paint", "100"),
                ("Nail Cut / File / Polish", "200")]),
    dict(id="makeup", title="Makeup &amp; Bridal",
         blurb="Everyday glam to full bridal packages",
         groups=[("Everyday &amp; Party Makeup", [("Eye Make Up", "1,000", O), ("Trial Make Up", "1,000"),
                                                   ("Party Make Up", "2,500", O)]),
                 ("Occasion &amp; Bridal Makeup", [("Occasion Make Up", "6,000", O),
                                                     ("Classic Bride Make Up", "8,000", O),
                                                     ("Reception Make Up", "8,500", O),
                                                     ("HD Bride Make Up", "10,000", O)]),
                 ("Designer Bridal Packages", [("Trial Make Up", "2,000", O),
                                                 ("Light Make Up", "4,500", O),
                                                 ("Occasion Make Up", "10,000", O),
                                                 ("Bridal Make Up", "12,000", O),
                                                 ("Bridal Make Up (HD Airbrush)", "16,000", O)]),
                 ("Hair Do &amp; Draping", [("Hair Do", "500"), ("Advance Hair Do", "800"),
                                            ("Saree Drape", "500")])]),
]

men = [
    dict(id="hair", title="Hair Cut &amp; Styling",
         blurb="Cuts, beard trims, shaves &amp; treatments",
         items=[("Hair Cut &amp; Styling (With Wash)", "250"), ("Hair Cut", "200"),
                ("Boys (Below 5 Years)", "200"), ("Hair Styling", "150"), ("Beard Trim", "150"),
                ("Detan Shave", "450"), ("Shave", "150"), ("Shampoo &amp; Conditioner", "150"),
                ("Shampoo &amp; Conditioner (Premium)", "250"),
                ("Signature Shampoo &amp; Conditioner", "450"), ("Scalp Scrub", "300"),
                ("Keratin Treatment", "2,000", O), ("Smoothing / Straightening", "2,000", O),
                ("Botox Treatment", "3,000", O), ("Nanoplastic Treatment", "3,500", O)]),
    dict(id="colour", title="Colour",
         blurb="Beard, root touch-up &amp; global colour",
         items=[("Colour Application", "600"), ("Beard Colour", "400"), ("Root Touch Up", "1,000"),
                ("Root Touch Up (Ammonia Free)", "1,200"), ("Global Colour", "1,000", O),
                ("Mustache Colour", "150")]),
    dict(id="spa", title="Hair Spa &amp; Treatments",
         blurb="Anti-hair-fall, anti-dandruff &amp; repair spas",
         items=[("Anti-Hair Fall Spa", "1,000"), ("L’Oréal Hair Spa", "850"),
                ("Anti-Dandruff Spa", "800"),
                ("Intense Repair Treatment &amp; Spa (Moroccan / Botolis)", "1,800"),
                ("Detox Hair Spa", "1,400"),
                ("Collagen Dry Damage Intense Moisture Spa", "2,000")]),
    dict(id="grooming", title="Oil Massage &amp; Detan",
         blurb="Relaxing oil massage &amp; sun-tan removal",
         groups=[("Oil Massage", [("Dry", "300"), ("Coconut Oil", "400"), ("Almond Oil", "500"),
                                  ("Olive Oil", "500")]),
                 ("Detan", [("Face &amp; Neck Detan", "500"), ("Detan (Hand)", "750")])]),
    dict(id="skin", title="Skin &amp; Facials",
         blurb="Clean-ups &amp; facials for every skin type",
         items=[("Power Brightening Mask", "500"), ("Clean Up", "500"), ("Anti-Tan Clean Up", "1,000"),
                ("Premium Clean Up", "1,200"), ("Whitening Brightening Facial", "2,500"),
                ("Derma Pro Facial", "2,800"), ("Kanpeki Facial", "2,000"),
                ("Sophic Facial", "3,600"), ("Facial for Groom", "3,200"),
                ("Signature Facial", "3,500")]),
    dict(id="makeup", title="Grooming &amp; Makeup",
         blurb="Complete groom-day grooming",
         items=[("Groom Make Up", "2,500", O)]),
    dict(id="nails", title="Manicure &amp; Pedicure",
         blurb="Classic care &amp; spa upgrades",
         items=[("Pedicure", "650"), ("Manicure", "550"), ("Pedi Spa", "1,000"), ("Mani Spa", "800")]),
]

ICONS = {
    "hair": '<circle cx="9" cy="24" r="4.4"/><circle cx="23" cy="24" r="4.4"/><path d="M12.6 21.2 24 4M19.4 21.2 8 4"/>',
    "skin": '<path d="M16 4c4.6 5.4 7.6 9.3 7.6 13.2A7.6 7.6 0 0 1 16 25a7.6 7.6 0 0 1-7.6-7.8C8.4 13.3 11.4 9.4 16 4Z"/>',
    "makeup": '<path d="M20 5l7 7-13 13H7v-7L20 5Z"/><path d="M17.5 7.5 24.5 14.5"/>',
    "grooming": '<path d="M7 25V13l9-7 9 7v12"/><path d="M13 25v-7h6v7"/>',
    "nails": '<rect x="9" y="7" width="14" height="18" rx="7"/><path d="M12 12h8"/>',
    "colour": '<circle cx="16" cy="16" r="9"/><path d="M16 7a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none" opacity=".25"/>',
    "spa": '<path d="M6 22c0-8 4.5-13 10-13s10 5 10 13"/><path d="M16 22v-7"/>',
    "threading": '<path d="M6 8c6 4 14 4 20 0M6 24c6-4 14-4 20 0"/><circle cx="16" cy="16" r="2.2"/>',
}


def price_row(name, amount, badge=None):
    badge_html = f'<small>{badge}</small>' if badge else ""
    return f"""        <div class="price-row">
          <span class="price-row__name">{name}</span>
          <span class="price-row__dots"></span>
          <span class="price-row__amount">₹{amount}{badge_html}</span>
        </div>"""


def group_html(g):
    out = [f'    <div class="menu__group">',
           '      <div class="menu__group-head">',
           f'        <h3>{g["title"]}</h3>',
           f'        <p>{g["blurb"]}</p>',
           '      </div>',
           '      <div>']
    if "groups" in g:
        for sub_title, items in g["groups"]:
            out.append(f'        <p class="price-sub">{sub_title}</p>')
            out.append('        <div class="price-list">')
            out.extend(price_row(*i) for i in items)
            out.append('        </div>')
    else:
        out.append('        <div class="price-list">')
        out.extend(price_row(*i) for i in g["items"])
        out.append('        </div>')
    out += ['      </div>', '    </div>']
    return "\n".join(out)


def menu_html(items, gender):
    return "\n".join([
        f'  <div class="menu" data-menu="{gender}"' + ("" if gender == "women" else " hidden>"),
        "\n".join(group_html(g) for g in items),
        "  </div>",
    ])


HEADER = """<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Services &amp; Price List | Valentino X Salon — Ranchi</title>
<meta name="description" content="Complete Valentino X Salon price list for him and her — haircuts, colour, keratin, hair spa, facials, threading, waxing, nails, party makeup and bridal packages in Ranchi.">
<meta name="theme-color" content="#100e0c">
<meta property="og:title" content="Services &amp; Price List | Valentino X Salon">
<meta property="og:description" content="Every service. One honest price list — for him and her.">
<meta property="og:image" content="assets/img/gallery-colour.jpg">
<link rel="icon" href="assets/img/logo-light.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

<a class="skip" href="#main">Skip to content</a>

<div id="preloader" aria-hidden="true"><img src="assets/img/logo-light.png" alt=""></div>
<div class="scroll-progress" aria-hidden="true"></div>

<header class="header is-solid">
  <div class="container header__inner">
    <a class="brand" href="index.html" aria-label="Valentino X Salon — home">
      <img class="brand__logo-light" src="assets/img/logo-light.png" alt="Valentino X Salon logo">
      <img class="brand__logo-dark" src="assets/img/logo-dark.png" alt="">
      <span class="brand__text">
        <span class="brand__name">Valentino X</span>
        <span class="brand__sub">Hair · Beauty · Makeup · Nails</span>
      </span>
    </a>
    <nav class="nav" aria-label="Primary">
      <a class="nav__link" href="index.html">Home</a>
      <a class="nav__link" href="about.html">About</a>
      <a class="nav__link" href="service.html" aria-current="page">Services</a>
      <a class="nav__link" href="portfolio.html">Gallery</a>
      <a class="nav__link" href="contact.html">Contact</a>
    </nav>
    <div class="header__actions">
      <a class="header__phone" href="tel:+919006445333">+91 90064 45333</a>
      <a class="btn btn--ghost btn--sm" href="https://wa.me/919006445333?text=Hi%20Valentino%20X%20Salon%2C%20I%20want%20to%20book%20an%20appointment" target="_blank" rel="noopener"><span>Book Now</span></a>
      <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><span></span></button>
    </div>
  </div>
</header>

<div class="drawer" id="drawer">
  <a class="drawer__link" href="index.html"><small>01</small> Home</a>
  <a class="drawer__link" href="about.html"><small>02</small> About</a>
  <a class="drawer__link" href="service.html"><small>03</small> Services</a>
  <a class="drawer__link" href="portfolio.html"><small>04</small> Gallery</a>
  <a class="drawer__link" href="contact.html"><small>05</small> Contact</a>
  <div class="drawer__foot">
    <a href="tel:+919006445333">+91 90064 45333</a>
    <a href="tel:+919204771303">+91 92047 71303</a>
    <span>Ashok Nagar, Ranchi · 10 AM – 8 PM</span>
  </div>
</div>

<main id="main">

<section class="page-hero">
  <div class="page-hero__bg" aria-hidden="true"><img src="assets/img/gallery-colour.jpg" alt=""></div>
  <div class="container page-hero__inner">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="index.html">Home</a><span>/</span><span>Services</span>
    </nav>
    <h1>Every Service.<br><em>One Honest Price List.</em></h1>
    <p class="lead" style="max-width:56ch">From everyday cuts to full bridal packages — browse the complete Valentino X menu for him &amp; her, no surprises at the counter.</p>
  </div>
</section>
"""

FOOTER = """
<section class="section section--dark">
  <div class="container cta-band__inner">
    <div class="reveal">
      <p class="kicker">Where Luxury Meets Affordability</p>
      <h2 style="font-size:clamp(2rem,4.6vw,3.5rem)">Ready To Book <em style="font-style:italic;color:var(--gold-soft)">Your Service?</em></h2>
      <p style="color:var(--muted-light);margin-top:1rem;max-width:50ch">Message us on WhatsApp with the service you'd like and we'll confirm your slot &amp; final price in minutes.</p>
    </div>
    <div class="btn-row reveal" style="--d:100ms">
      <a class="btn btn--gold" href="https://wa.me/919006445333?text=Hi%20Valentino%20X%20Salon%2C%20I%20want%20to%20book%20an%20appointment" target="_blank" rel="noopener"><span>Book Appointment</span></a>
      <a class="btn btn--ghost" href="contact.html"><span>Contact Us</span></a>
    </div>
  </div>
</section>

</main>

<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div>
        <a class="brand" href="index.html">
          <img src="assets/img/logo-light.png" alt="Valentino X Salon logo">
          <span class="brand__text">
            <span class="brand__name">Valentino X</span>
            <span class="brand__sub">Salon · Ranchi</span>
          </span>
        </a>
        <p class="footer__about">A luxury unisex salon in Ashok Nagar, Ranchi. Hair, skin, makeup, bridal and nails — delivered to international standards, at prices that stay honest.</p>
        <div class="socials">
          <a href="https://www.instagram.com/valentinoxsalon/?hl=en" target="_blank" rel="noopener" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="https://wa.me/919006445333" target="_blank" rel="noopener" aria-label="WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.3-.5 0-1 .1-1.7-.1a12 12 0 0 1-5.9-5.1c-.4-.7-.6-1.4-.5-2 0-.5.5-1.4 1-1.7.2-.1.5-.1.7 0l.9 1.5c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5a8 8 0 0 0 3.2 2.7c.2.1.4 0 .5-.1l.7-.8c.1-.2.3-.2.5-.1l1.6.8c.2.1.3.3.2.5Z"/></svg>
          </a>
          <a href="https://www.google.com/maps/place/Valentino+X+Family+Salon/@23.350229,85.2975365,17z" target="_blank" rel="noopener" aria-label="Google Maps">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>
          </a>
        </div>
      </div>
      <div>
        <h4>Explore</h4>
        <div class="footer__links">
          <a href="index.html">Home</a>
          <a href="about.html">About Us</a>
          <a href="service.html">Services &amp; Prices</a>
          <a href="portfolio.html">Gallery</a>
          <a href="contact.html">Contact</a>
        </div>
      </div>
      <div>
        <h4>Services</h4>
        <div class="footer__links">
          <a href="service.html#hair">Hair Cutting &amp; Colour</a>
          <a href="service.html#skin">Skin &amp; Facials</a>
          <a href="service.html#makeup">Makeup &amp; Bridal</a>
          <a href="service.html#grooming">Beauty &amp; Grooming</a>
          <a href="service.html#nails">Nails &amp; Spa</a>
        </div>
      </div>
      <div>
        <h4>Visit Us</h4>
        <div class="footer__contact">
          <div>
            <small>Address</small>
            <span>Mohan Marketing Complex, Shop No-11, Ground Floor, Ashok Nagar (Near Argora Chowk), Ranchi – 834002</span>
          </div>
          <div>
            <small>Call / WhatsApp</small>
            <a href="tel:+919006445333">+91 90064 45333</a>
            <a href="tel:+919204771303">+91 92047 71303</a>
          </div>
          <div>
            <small>Hours</small>
            <span>Open daily · 10:00 AM – 8:00 PM</span>
          </div>
        </div>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© <span data-year>2026</span> Valentino X Salon, Ranchi. All rights reserved.</span>
      <span>Reconstruction of valenxsalon.in · built for demonstration</span>
    </div>
  </div>
</footer>

<div class="float">
  <a class="float__btn float__wa" href="https://wa.me/919006445333?text=Hi%20Valentino%20X%20Salon%2C%20I%20want%20to%20book%20an%20appointment" target="_blank" rel="noopener" aria-label="Book on WhatsApp">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.3-.5 0-1 .1-1.7-.1a12 12 0 0 1-5.9-5.1c-.4-.7-.6-1.4-.5-2 0-.5.5-1.4 1-1.7.2-.1.5-.1.7 0l.9 1.5c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5a8 8 0 0 0 3.2 2.7c.2.1.4 0 .5-.1l.7-.8c.1-.2.3-.2.5-.1l1.6.8c.2.1.3.3.2.5Z"/></svg>
  </a>
  <button class="float__btn float__top" type="button" aria-label="Back to top">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 19V5M6 11l6-6 6 6"/></svg>
  </button>
</div>

<script src="assets/js/main.js" defer></script>
</body>
</html>
"""

BODY = """
<section class="section">
  <div class="container">
    <div class="gender-switch">
      <div class="tabs" role="tablist" aria-label="Price list">
        <button class="tab is-active" type="button" role="tab" aria-selected="true" data-gender="women">For Her</button>
        <button class="tab" type="button" role="tab" aria-selected="false" data-gender="men">For Him</button>
      </div>
    </div>

    <div class="price-search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4.3-4.3"/></svg>
      <label class="sr-only" for="price-search" style="position:absolute;left:-9999px">Search services</label>
      <input id="price-search" type="search" placeholder="Search a service — facial, keratin, bridal…" data-price-search autocomplete="off">
    </div>

    <p class="price-note">Prices marked <strong>Onwards</strong> vary by hair/skin length, condition &amp; product used and are confirmed during consultation. All prices are subject to change without prior notice.</p>

__MENUS__

    <div class="no-results">No service matches your search. Try a different word, or WhatsApp us and we'll help.</div>

    <div class="btn-row reveal" style="margin-top:3rem; justify-content:center">
      <a class="btn btn--gold" href="https://wa.me/919006445333?text=Hi%20Valentino%20X%20Salon%2C%20I%20want%20to%20book%20an%20appointment" target="_blank" rel="noopener"><span>Book Appointment</span></a>
    </div>
  </div>
</section>
"""

anchor_map = [("hair", "Hair"), ("skin", "Skin"), ("makeup", "Makeup &amp; Bridal"),
              ("grooming", "Beauty &amp; Grooming"), ("nails", "Nails &amp; Spa")]

# anchor targets: first matching group in each menu
def add_anchors(menu, items, prefix=""):
    out = menu
    for g in items:
        anchor = prefix + g["id"]
        out = out.replace(f'<div class="menu__group">\n      <div class="menu__group-head">\n        <h3>{g["title"]}</h3>',
                          f'<div class="menu__group" id="{anchor}">\n      <div class="menu__group-head">\n        <h3>{g["title"]}</h3>', 1)
    return out

menus = add_anchors(menu_html(women, "women"), women) + "\n" + add_anchors(menu_html(men, "men"), men, "men-")

page = HEADER + BODY.replace("__MENUS__", menus) + FOOTER
with open("service.html", "w", encoding="utf-8") as fh:
    fh.write(page)
print("service.html written:", len(page), "bytes")
