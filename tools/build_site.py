"""Build the Your Choice Garments static site pages from the approved copy.

Run:  python tools/build_site.py
Outputs: <url>/index.html, sitemap.xml, robots.txt, 404.html
"""
import html
import json
import os
import re
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "tools", "site_content.json")
SITE = "https://your-choice-garments.vercel.app"
WA = "918220089690"
EMAIL = "yourchoicegarments@hacclothings.com"
PHONE_DISPLAY = "+91 82200 89690"
ADDRESS = "2, 1st Street, Balamurugan Nagar, Valayankadu, Tiruppur – 641603, Tamil Nadu"

pages = json.load(open(DATA, encoding="utf-8"))
by_url = {p["url"]: p for p in pages}

# --------------------------------------------------------------------------- registry

PRODUCT_IMAGE = {
    "/t-shirts/round-neck/": ("assets/products/t-shirts/regular-fit-tee-navy.jpg",
                              "Plain round neck T-shirt from the Your Choice Garments range"),
    "/t-shirts/oversized/": ("assets/products/oversized/oversized-tee-black.jpg",
                             "Oversized T-shirt in a relaxed fit, made in Tiruppur"),
    "/t-shirts/polo/": ("assets/products/polo/polo-tee-navy-pocket.jpg",
                        "Cotton polo T-shirt with collar and placket"),
    "/t-shirts/polyester-sports/": ("assets/products/performance/performance-jersey-full-sleeve-black.jpg",
                                    "Polyester performance jersey made for team wear"),
    "/t-shirts/full-sleeve/": ("assets/products/full-sleeve/full-sleeve-quarter-zip-black.jpg",
                               "Full sleeve pullover made in Tiruppur"),
    "/t-shirts/boys-cotton/": ("assets/products/t-shirts/regular-fit-tee-navy.jpg",
                               "Cotton T-shirt from the Tiruppur knitwear range"),
    "/winter-wear/hoodies/": ("assets/products/hoodies/hoodie-black.jpg",
                              "Pullover hoodie with kangaroo pocket, made in Tiruppur"),
    "/winter-wear/sweatshirts/": ("assets/products/sweatshirts/sweatshirt-pocket-taupe.jpg",
                                  "Kangaroo-pocket sweatshirt made in Tiruppur"),
    "/customisation/custom-printed-t-shirts/": ("assets/products/custom-printed/custom-printed-tee-black.jpg",
                                                "Custom printed T-shirt produced in Tiruppur"),
    "/private-label/": ("assets/products/t-shirts/regular-fit-tee-navy.jpg",
                        "Cotton T-shirt ready for private label branding"),
}

HUB_CHILDREN = {
    "/t-shirts/": ["/t-shirts/round-neck/", "/t-shirts/oversized/", "/t-shirts/polo/",
                   "/t-shirts/polyester-sports/", "/t-shirts/full-sleeve/", "/t-shirts/boys-cotton/"],
    "/winter-wear/": ["/winter-wear/hoodies/", "/winter-wear/sweatshirts/"],
    "/customisation/": ["/customisation/custom-printed-t-shirts/", "/private-label/"],
}

LABELS = {
    "/": "Home",
    "/about/": "About",
    "/products/": "Products",
    "/t-shirts/": "T-Shirts",
    "/t-shirts/round-neck/": "Round Neck T-Shirts",
    "/t-shirts/oversized/": "Oversized T-Shirts",
    "/t-shirts/polo/": "Polo T-Shirts",
    "/t-shirts/polyester-sports/": "Polyester Sports T-Shirts",
    "/t-shirts/full-sleeve/": "Full Sleeve T-Shirts",
    "/t-shirts/boys-cotton/": "Boys Cotton T-Shirts",
    "/winter-wear/": "Winter Wear",
    "/winter-wear/hoodies/": "Hoodies",
    "/winter-wear/sweatshirts/": "Sweatshirts",
    "/customisation/": "Customisation",
    "/customisation/custom-printed-t-shirts/": "Custom Printed T-Shirts",
    "/private-label/": "Private Label",
    "/wholesale/": "Wholesale",
    "/wholesale-t-shirts-tamil-nadu/": "Tamil Nadu Wholesale",
    "/manufacturing/": "Manufacturing",
    "/portfolio/": "Portfolio",
    "/blog/": "Blog",
    "/contact/": "Contact",
    "/hac/": "HAC",
}

PARENTS = {
    "/about/": "/", "/products/": "/", "/t-shirts/": "/products/",
    "/t-shirts/round-neck/": "/t-shirts/", "/t-shirts/oversized/": "/t-shirts/",
    "/t-shirts/polo/": "/t-shirts/", "/t-shirts/polyester-sports/": "/t-shirts/",
    "/t-shirts/full-sleeve/": "/t-shirts/", "/t-shirts/boys-cotton/": "/t-shirts/",
    "/winter-wear/": "/products/", "/winter-wear/hoodies/": "/winter-wear/",
    "/winter-wear/sweatshirts/": "/winter-wear/",
    "/customisation/": "/", "/customisation/custom-printed-t-shirts/": "/customisation/",
    "/private-label/": "/customisation/", "/wholesale/": "/", "/wholesale-t-shirts-tamil-nadu/": "/wholesale/",
    "/manufacturing/": "/", "/portfolio/": "/", "/blog/": "/", "/contact/": "/", "/hac/": "/",
}

SERVICE_URLS = {"/customisation/", "/customisation/custom-printed-t-shirts/", "/private-label/"}
PRODUCT_LABEL = {
    "Round Neck T-Shirts": "/t-shirts/round-neck/",
    "Oversized T-Shirts": "/t-shirts/oversized/",
    "Polo T-Shirts": "/t-shirts/polo/",
    "Polyester Sports T-Shirts": "/t-shirts/polyester-sports/",
    "Full Sleeve T-Shirts": "/t-shirts/full-sleeve/",
    "Hoodies": "/winter-wear/hoodies/",
    "Sweatshirts": "/winter-wear/sweatshirts/",
    "Boys Cotton T-Shirts": "/t-shirts/boys-cotton/",
    "Custom Printed T-Shirts": "/customisation/custom-printed-t-shirts/",
    "Private Label": "/private-label/",
}

PRODUCT_URLS = set(PRODUCT_IMAGE) - SERVICE_URLS
BLOG_URLS = {p["url"] for p in pages if p["kind"] == "blog"}

HERO_IMAGE = {
    "/about/": ("assets/manufacturing/production-floor/unit-overview.jpg",
                "Your Choice Garments unit in Valayankadu, Tiruppur"),
    "/products/": ("assets/products/oversized/oversized-tee-black.jpg",
                   "Wholesale knitwear from the Your Choice Garments catalogue"),
    "/t-shirts/": ("assets/products/t-shirts/regular-fit-tee-navy.jpg",
                   "Range of wholesale T-shirts made in Tiruppur"),
    "/winter-wear/": ("assets/products/hoodies/hoodie-black.jpg",
                      "Hoodies and sweatshirts made in Tiruppur"),
    "/customisation/": ("assets/products/custom-printed/custom-printed-tee-black.jpg",
                        "Custom printed T-shirts ready for dispatch from Tiruppur"),
    "/wholesale/": ("assets/manufacturing/production-floor/production-line.jpg",
                    "Bulk T-shirt order in production at the Tiruppur unit"),
    "/wholesale-t-shirts-tamil-nadu/": ("assets/manufacturing/packing/packing.jpg",
                                        "Garments packed for dispatch from Tiruppur"),
    "/manufacturing/": ("assets/manufacturing/production-floor/production-line.jpg",
                        "Garment production line at the Your Choice Garments unit in Tiruppur"),
    "/portfolio/": ("assets/portfolio/engarde-fencing-01.jpg",
                    "Team kit produced for a Tiruppur sports club"),
    "/blog/": ("assets/blog/blog-1.jpg", "Tiruppur knitwear sourcing guide"),
    "/contact/": ("assets/manufacturing/production-floor/unit-overview.jpg",
                  "Your Choice Garments unit entrance in Valayankadu, Tiruppur"),
    "/hac/": ("assets/brand/hac-logo-themed.jpg", "HAC clothing label from Tiruppur"),
}

TARGET_URL = {
    "t-shirts hub": "/t-shirts/", "winter wear hub": "/winter-wear/",
    "customisation hub": "/customisation/", "private label": "/private-label/",
    "wholesale": "/wholesale/", "manufacturing": "/manufacturing/",
    "tamil nadu page": "/wholesale-t-shirts-tamil-nadu/", "portfolio": "/portfolio/",
    "contact": "/contact/", "homepage": "/", "about": "/about/",
    "round neck": "/t-shirts/round-neck/", "oversized": "/t-shirts/oversized/",
    "polo": "/t-shirts/polo/", "polyester sports": "/t-shirts/polyester-sports/",
    "full sleeve": "/t-shirts/full-sleeve/", "boys cotton": "/t-shirts/boys-cotton/",
    "hoodies": "/winter-wear/hoodies/", "sweatshirts": "/winter-wear/sweatshirts/",
    "custom printed t-shirts": "/customisation/custom-printed-t-shirts/",
    "all 10 product and private label pages": "/products/",
    "all 8 posts": "/blog/",
}

GLOBAL_LINKS = [
    ("Wholesale page", "/wholesale/"),
    ("Manufacturing page", "/manufacturing/"),
    ("Customisation page", "/customisation/"),
    ("Private Label page", "/private-label/"),
    ("Tamil Nadu wholesale page", "/wholesale-t-shirts-tamil-nadu/"),
    ("Portfolio page", "/portfolio/"),
    ("GSM and fabric guide", "/blog/tshirt-gsm-fabric-guide-bulk-orders/"),
    ("Contact page", "/contact/"),
    ("T-Shirts hub", "/t-shirts/"),
    ("Winter Wear hub", "/winter-wear/"),
]

# --------------------------------------------------------------------------- helpers

CONFIRM_RX = re.compile(r"\s?\[CONFIRM[^\]]*\]")
DROP_SENTENCE_RX = re.compile(r"[^.]*\b51 to 100 people\b[^.]*\.\s?")


def esc(text):
    return html.escape(text, quote=True)


def clean_text(text):
    text = DROP_SENTENCE_RX.sub("", text)
    text = CONFIRM_RX.sub("", text)
    text = re.sub(r"\s{2,}", " ", text)
    text = re.sub(r"\s+([.,;:])", r"\1", text)
    return text.strip()


def label_for(url):
    if url in LABELS:
        return LABELS[url]
    for p in pages:
        if p["url"] == url:
            return p["title"]
    return url.strip("/").replace("-", " ").title()


def breadcrumbs(url):
    trail = []
    cur = url
    while cur:
        trail.append((cur, label_for(cur)))
        cur = PARENTS.get(cur)
    trail.reverse()
    return trail


def wa_link(message):
    return "https://wa.me/%s?text=%s" % (WA, urllib.parse.quote(message, safe=""))


QUOTE_MSG = "Hello Your Choice Garments, I would like a bulk quotation. Garment:  Quantity:  Sizes:  Colours:  Branding:  Delivery location: "


def linkify(text, page_links, used):
    """Wrap the first occurrence of each approved anchor and a few site-wide phrases."""
    if not text:
        return text
    pairs = [(l["anchor"], TARGET_URL.get(l["target"].strip().lower(), "")) for l in page_links]
    pairs += GLOBAL_LINKS
    out = text
    for anchor, url in pairs:
        if not url or used.get(anchor):
            continue
        pattern = re.compile(r"(?<![\w>])" + re.escape(anchor) + r"(?![\w<])", re.IGNORECASE)
        m = pattern.search(out)
        if not m:
            continue
        out = out[:m.start()] + '<a href="%s">%s</a>' % (url, m.group(0)) + out[m.end():]
        used[anchor] = True
    return out


def render_blocks(blocks, page_links, skip_first_para=True):
    used = {}
    html_out = []
    first_para_skipped = not skip_first_para
    for b in blocks:
        t = b["type"]
        if t == "p":
            text = clean_text(b["text"])
            if not text:
                continue
            if not first_para_skipped:
                first_para_skipped = True
                continue
            html_out.append("<p>%s</p>" % linkify(esc(text), page_links, used))
        elif t == "h2":
            html_out.append("<h2>%s</h2>" % esc(b["text"]))
        elif t == "h3":
            html_out.append("<h3>%s</h3>" % esc(b["text"]))
        elif t == "caption":
            html_out.append('<p class="scenario-caption">%s</p>' % esc(clean_text(b["text"])))
        elif t == "ul":
            items = [clean_text(i) for i in b["items"] if clean_text(i)]
            if items:
                html_out.append("<ul>%s</ul>" % "".join(
                    "<li>%s</li>" % linkify(esc(i), page_links, used) for i in items))
        elif t == "ol":
            items = [clean_text(i) for i in b["items"] if clean_text(i)]
            if items:
                html_out.append("<ol>%s</ol>" % "".join(
                    "<li>%s</li>" % linkify(esc(i), page_links, used) for i in items))
        elif t == "table":
            head = b["rows"][0]
            body = b["rows"][1:]
            th = "".join("<th>%s</th>" % esc(c) for c in head)
            trs = []
            for row in body:
                cells = []
                for c in row:
                    c = clean_text(c)
                    if c.startswith("[CONFIRM"):
                        continue
                    cells.append("<td>%s</td>" % linkify(esc(c), page_links, used))
                if cells:
                    trs.append("<tr>%s</tr>" % "".join(cells))
            if trs:
                html_out.append(
                    '<div class="table-wrap"><table class="content-table"><thead><tr>%s</tr></thead>'
                    "<tbody>%s</tbody></table></div>" % (th, "".join(trs)))
        elif t == "faq":
            rows = []
            for item in b["items"]:
                q = esc(clean_text(item["q"]))
                a = esc(clean_text(item["a"]))
                if not q or not a:
                    continue
                rows.append("<details><summary>%s</summary><p>%s</p></details>" % (q, a))
            if rows:
                html_out.append("<h2>%s</h2>" % esc(b.get("heading", "Frequently Asked Questions")))
                html_out.append('<div class="faq">%s</div>' % "".join(rows))
        elif t == "cta":
            continue
    return "\n".join(html_out), used


def split_intro(blocks):
    """First paragraph(s) before the first heading become the hero lead."""
    lead, rest, i = [], [], 0
    for i, b in enumerate(blocks):
        if b["type"] in ("h2", "h3", "table", "faq"):
            rest = blocks[i:]
            break
        if b["type"] == "p":
            lead.append(clean_text(b["text"]))
        elif b["type"] in ("ul", "ol", "caption"):
            rest = blocks[i:]
            break
    else:
        rest = []
    return " ".join(x for x in lead if x), rest


def strip_request_quote(blocks):
    """The final Request a Quote section becomes the CTA band, not body copy."""
    for i in range(len(blocks) - 1, -1, -1):
        b = blocks[i]
        if b["type"] == "h2" and b["text"] == "Request a Quote":
            return blocks[:i]
    return blocks


# --------------------------------------------------------------------------- schema

def schema_graph(url, page, image):
    graph = []
    crumb = breadcrumbs(url)
    graph.append({
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": name,
             "item": SITE + (u if u != "/" else "/")}
            for i, (u, name) in enumerate(crumb)
        ],
    })
    if url == "/" or url == "/contact/":
        graph.append({
            "@type": "LocalBusiness",
            "name": "Your Choice Garments",
            "telephone": "+" + WA,
            "email": EMAIL,
            "url": SITE + "/",
            "image": SITE + "/" + image,
            "description": "Garment manufacturer and wholesale supplier in Tiruppur, Tamil Nadu.",
            "address": {"@type": "PostalAddress", "streetAddress": "2, 1st Street, Balamurugan Nagar, Valayankadu",
                        "addressLocality": "Tiruppur", "addressRegion": "Tamil Nadu",
                        "postalCode": "641603", "addressCountry": "IN"},
            "areaServed": "Tamil Nadu",
        })
    if url in PRODUCT_URLS:
        graph.append({
            "@type": "Product",
            "name": page["h1"],
            "description": page["metaDescription"],
            "image": SITE + "/" + image,
            "category": "Wholesale knitwear",
            "brand": {"@type": "Brand", "name": "Your Choice Garments"},
            "manufacturer": {"@type": "Organization", "name": "Your Choice Garments",
                             "url": SITE + "/"},
            "url": SITE + url,
        })
    if url in SERVICE_URLS:
        graph.append({
            "@type": "Service",
            "name": page["h1"],
            "description": page["metaDescription"],
            "serviceType": "Garment customisation and private label manufacturing",
            "provider": {"@type": "LocalBusiness", "name": "Your Choice Garments",
                         "telephone": "+" + WA, "url": SITE + "/"},
            "areaServed": "Tamil Nadu",
            "url": SITE + url,
        })
    if url in BLOG_URLS:
        graph.append({
            "@type": "BlogPosting",
            "headline": page["h1"],
            "description": page["metaDescription"],
            "datePublished": "2026-11-30",
            "dateModified": "2026-11-30",
            "author": {"@type": "Organization", "name": "Your Choice Garments"},
            "publisher": {"@type": "Organization", "name": "Your Choice Garments",
                          "url": SITE + "/"},
            "image": SITE + "/" + image,
            "mainEntityOfPage": {"@type": "WebPage", "@id": SITE + url},
        })
    return {"@context": "https://schema.org", "@graph": graph}


# --------------------------------------------------------------------------- shell

HEAD = """<!DOCTYPE html><html lang="en-GB"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="{robots}">
<link rel="canonical" href="{site}{url}">
<meta property="og:type" content="{ogtype}">
<meta property="og:site_name" content="Your Choice Garments">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{site}{url}">
<meta property="og:image" content="{site}/{image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="image" href="/{image}" fetchpriority="high">
<link rel="stylesheet" href="/css/styles.css">
<link rel="stylesheet" href="/css/im-trust.css">
<script defer src="/js/config.js"></script>
<script defer src="/js/common.js"></script>
<script defer src="/js/specular.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap" rel="stylesheet">
<link rel="icon" type="image/png" href="/assets/brand/favicon-white.png"><link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png">
<script type="application/ld+json">{schema}</script>
</head><body>
<div id="site-header"></div>
<main>
{main}
</main>
<div id="site-footer"></div>
{scripts}
</body></html>
"""


def page_hero(url, page, lead, image, alt):
    trail = breadcrumbs(url)
    inner = '<a href="/">Home</a>'
    for u, name in trail[1:]:
        if u == url:
            inner += " / <span>%s</span>" % esc(name)
        else:
            inner += ' / <a href="%s">%s</a>' % (u, esc(name))
    crumb = '<nav class="breadcrumb" aria-label="Breadcrumb">%s</nav>' % inner
    buttons = ('<div class="btn-row" style="margin-top:26px">'
               '<a class="btn btn-primary" href="%s" target="_blank" rel="noopener">Request a Quote</a>'
               '<a class="btn btn-outline" href="/contact/">Contact Us</a></div>') % wa_link(QUOTE_MSG)
    media = ""
    if image:
        media = ('<div class="page-media"><img src="/%s" alt="%s" width="%d" height="%d" '
                 'fetchpriority="high"></div>') % (image, esc(alt), *img_size(image))
    return """<section class="page-hero"><div class="container">
%s
<p class="eyebrow">%s</p>
<h1>%s</h1>
<p class="lead">%s</p>
%s
</div></section>
%s""" % (crumb, esc(label_for(url)), esc(page["h1"]), esc(lead), buttons, media)


def cta_band(text):
    return """<section class="cta-band"><div class="container">
<div><h2>Request a Quote</h2><p>%s</p></div>
<div class="ctas"><a class="btn btn-primary" href="%s" target="_blank" rel="noopener">WhatsApp Quote</a>
<a class="btn btn-outline" href="/contact/">Contact</a></div>
</div></section>""" % (esc(clean_text(text)), wa_link(QUOTE_MSG))


def related_links(page, used):
    seen, out = set(), []
    for l in page.get("links", []):
        url = TARGET_URL.get(l["target"].strip().lower())
        if not url or url in seen or url == page["url"]:
            continue
        seen.add(url)
        out.append('<a href="%s">%s</a>' % (url, esc(label_for(url))))
    if len(out) < 2:
        for url in ("/products/", "/wholesale/", "/contact/"):
            if url != page["url"] and url not in seen:
                out.append('<a href="%s">%s</a>' % (url, esc(label_for(url))))
                seen.add(url)
    return '<div class="related"><span class="related-title">Related</span>%s</div>' % "".join(out)


def child_cards(urls):
    cards = []
    for u in urls:
        p = by_url.get(u)
        if not p:
            continue
        img, alt = PRODUCT_IMAGE.get(u, HERO_IMAGE.get(u, ("assets/products/t-shirts/regular-fit-tee-navy.jpg", p["h1"])))
        cards.append("""<article class="pcard">
<a class="card-link" href="%s" aria-label="%s"></a>
<div class="thumb"><img src="/%s" alt="%s" width="%d" height="%d" loading="lazy"></div>
<div class="body"><h3>%s</h3><div class="meta">Wholesale · Bulk supply</div>
<span class="btn btn-ghost btn-sm card-btn">View %s</span></div></article>""" % (
            u, esc(p["h1"]), img, esc(alt), *img_size(img), esc(label_for(u)), esc(label_for(u))))
    return '<div class="grid grid-3" style="margin-top:34px">%s</div>' % "".join(cards)


def img_size(rel):
    from PIL import Image
    try:
        with Image.open(os.path.join(ROOT, rel)) as im:
            return im.width, im.height
    except Exception:
        return 1200, 900


# --------------------------------------------------------------------------- pages

def build_standard(p):
    url = p["url"]
    image, alt = PRODUCT_IMAGE.get(url) or HERO_IMAGE.get(url, ("assets/brand/your-choice-garments-logo-transparent.png", "Your Choice Garments"))
    lead, rest = split_intro(p["blocks"])
    rest = strip_request_quote(rest)
    body, used = render_blocks(rest, p.get("links", []))
    cta_text = next((clean_text(b["text"]) for b in p["blocks"] if b["type"] == "cta"), "")
    if not cta_text:
        last = next((b for b in reversed(p["blocks"]) if b["type"] == "h2" and b["text"] == "Request a Quote"), None)
        idx = p["blocks"].index(last) if last else -1
        if idx > -1:
            cta_text = " ".join(clean_text(b["text"]) for b in p["blocks"][idx + 1:] if b["type"] == "p")
    if not cta_text:
        cta_text = "Tell us the garment, quantity, sizes and colours and we will reply with options and a quotation."
    if url in BLOG_URLS:
        cta_text = "Ready to order? Send your requirement on WhatsApp."
    main = page_hero(url, p, lead, image, alt)
    main += '<section class="section"><div class="container content">%s%s</div></section>' % (body, related_links(p, used))
    if url in HUB_CHILDREN:
        main += '<section class="section section-grey"><div class="container"><div class="section-head"><div><p class="eyebrow">Explore</p><h2>Styles in this range</h2></div></div>%s</div></section>' % child_cards(HUB_CHILDREN[url])
    main += cta_band(cta_text)
    return main


def build_products(p):
    lead, rest = split_intro(p["blocks"])
    rest = strip_request_quote(rest)
    body, used = render_blocks(rest, p.get("links", []))
    # catalogue images are visual only; captions use the approved product names
    tiles = ""
    for u in ["/t-shirts/round-neck/", "/t-shirts/oversized/", "/t-shirts/polo/", "/t-shirts/polyester-sports/",
              "/t-shirts/full-sleeve/", "/t-shirts/boys-cotton/", "/winter-wear/hoodies/",
              "/winter-wear/sweatshirts/", "/customisation/custom-printed-t-shirts/"]:
        img, alt = PRODUCT_IMAGE[u]
        tiles += ('<a class="cat-tile" href="%s"><img src="/%s" alt="%s" width="%d" height="%d" loading="lazy">'
                  '<div class="cat-body"><div><h3>%s</h3><small>Wholesale</small></div><span class="arrow">→</span></div></a>') % (
            u, img, esc(alt), *img_size(img), esc(label_for(u)))
    main = page_hero("/products/", p, lead, HERO_IMAGE["/products/"][0], HERO_IMAGE["/products/"][1])
    main += '<section class="section"><div class="container"><div class="cat-grid">%s</div></div></section>' % tiles
    main += '<section class="section-sm"><div class="container content">%s%s</div></section>' % (body, related_links(p, used))
    main += cta_band("Request a quote for wholesale garments. Send garment, quantity, sizes and colours on WhatsApp.")
    return main


def build_blog_index(p):
    lead, _ = split_intro(p["blocks"])
    cards = ""
    for i, bp in enumerate([x for x in pages if x["kind"] == "blog"], start=1):
        img = "assets/blog/blog-%d.jpg" % min(i, 6)
        cards += """<article class="pcard">
<a class="card-link" href="%s" aria-label="%s"></a>
<div class="thumb"><img src="/%s" alt="%s" width="%d" height="%d" loading="lazy"></div>
<div class="body"><h3>%s</h3><p>%s</p><span class="btn btn-ghost btn-sm card-btn">Read the guide</span></div></article>""" % (
            bp["url"], esc(bp["h1"]), img, esc(bp["h1"]), *img_size(img), esc(bp["h1"]), esc(bp["metaDescription"]))
    main = page_hero("/blog/", p, lead, HERO_IMAGE["/blog/"][0], HERO_IMAGE["/blog/"][1])
    main += '<section class="section"><div class="container"><div class="grid grid-3">%s</div></div></section>' % cards
    main += cta_band("Ready to order? Send your requirement on WhatsApp.")
    return main


CONTACT_EXTRA = """
<section class="section">
 <div class="container split" style="align-items:start">
  <div>
   <p class="eyebrow">Direct lines</p>
   <h2>Call or WhatsApp</h2>
   <ul class="contact-list" style="margin-top:22px">
    <li><span class="ico" aria-hidden="true">☎</span><div><b>Phone / WhatsApp</b><a href="tel:+918220089690">+91 82200 89690</a><br><a href="tel:+919842230613">+91 98422 30613</a></div></li>
    <li><span class="ico" aria-hidden="true">✉</span><div><b>Email</b><a href="mailto:yourchoicegarments@hacclothings.com">yourchoicegarments@hacclothings.com</a></div></li>
    <li><span class="ico" aria-hidden="true">⌂</span><div><b>Unit address</b>2, 1st Street, Balamurugan Nagar, Valayankadu, Tiruppur – 641603, Tamil Nadu</div></li>
    <li><span class="ico" aria-hidden="true">↗</span><div><b>Directions</b><a href="https://www.google.com/maps/dir/?api=1&amp;destination=11.1187068,77.3221267" target="_blank" rel="noopener">Open in Google Maps</a></div></li>
   </ul>
   <p style="font-size:13px;color:var(--muted);margin-top:16px">Please contact us before visiting so we can confirm availability and share directions.</p>
  </div>
  <div class="form-card">
   <h3>Send an enquiry</h3>
   <p style="font-size:13px;color:var(--muted)">Opens WhatsApp with your message prefilled. Nothing is stored.</p>
   <form id="cform">
    <div class="row"><div><label for="cname">Name *</label><input id="cname" required name="name"></div><div><label for="cphone">Phone *</label><input id="cphone" required name="phone"></div></div>
    <label for="cemail">Email</label><input id="cemail" type="email" name="email">
    <label for="csubject">Enquiry type</label><select id="csubject" name="subject"><option>Wholesale / bulk</option><option>Custom apparel</option><option>Private label</option><option>Other</option></select>
    <label for="cmsg">Message *</label><textarea id="cmsg" required name="msg" rows="4" placeholder="Garment, quantity, sizes, colours, delivery location…"></textarea>
    <label class="consent"><input type="checkbox" required> I consent to being contacted about this enquiry.</label>
    <button class="btn btn-wa" type="submit" style="width:100%;margin-top:16px">Send on WhatsApp</button>
    <p class="form-note">Prefer to call? <a href="tel:+918220089690" style="color:var(--blue);font-weight:600">+91 82200 89690</a></p>
   </form>
  </div>
 </div>
</section>
<section class="section section-grey">
 <div class="container split" style="align-items:start">
  <div>
   <p class="eyebrow">Visit the unit</p>
   <h2>Visit Our Unit in Tiruppur</h2>
   <p style="margin-top:14px">2, 1st Street, Balamurugan Nagar, Valayankadu, Tiruppur – 641603, Tamil Nadu, India.</p>
   <p style="margin-top:8px;font-size:13.5px;color:var(--muted)">GST 33BKVPS2819B1Z0</p>
   <div class="btn-row" style="margin-top:22px">
    <a class="btn btn-primary" href="https://www.google.com/maps/dir/?api=1&amp;destination=11.1187068,77.3221267" target="_blank" rel="noopener">Get Directions ↗</a>
    <a class="btn btn-ghost" href="tel:+918220089690">Call before visiting</a>
   </div>
  </div>
  <div class="split-media">
   <iframe title="Your Choice Garments location" src="https://www.google.com/maps?q=11.1187068,77.3221267&amp;z=15&amp;output=embed" style="width:100%;height:320px;border:0;border-radius:var(--radius)" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </div>
 </div>
 <div class="container" style="margin-top:clamp(28px,4vw,44px)">
  <div class="im-trust">
   <img class="im-trust-logo" src="/assets/brand/indiamart-trustseal.jpg" alt="IndiaMART TrustSeal" loading="lazy">
   <div class="im-trust-content"><span class="im-trust-badge">IndiaMART TrustSeal Verified</span><h3>IndiaMART TrustSeal</h3>
    <p>Certificate ID 248288 · Valid till January 2027. Business verification credential only.</p></div>
   <div class="im-trust-actions"><a class="btn btn-ghost btn-sm trust-link" href="https://www.indiamart.com/hacclothings/trustseal/" target="_blank" rel="noopener" data-mobile-img="/assets/brand/indiamart-trustseal.jpg">Verify</a></div>
  </div>
 </div>
</section>
<script>
document.getElementById('cform').addEventListener('submit',e=>{
 e.preventDefault(); const f=new FormData(e.target);
 const url=waLink(`Hello Your Choice Garments,\\n\\nContact Enquiry\\nName: ${f.get('name')}\\nPhone: ${f.get('phone')}\\nEmail: ${f.get('email')}\\nType: ${f.get('subject')}\\nMessage: ${f.get('msg')}`);
 const win=window.open(url,'_blank'); if(!win) location.href=url;
});
</script>
"""


def build_contact(p):
    lead, rest = split_intro(p["blocks"])
    # drop the unverified CALL/address table rows; verified details are rendered in CONTACT_EXTRA
    kept = []
    for b in rest:
        if b["type"] == "table":
            continue
        if b["type"] == "h2" and b["text"] in ("Call or WhatsApp", "Visit Our Unit in Tiruppur"):
            continue
        if b["type"] == "p" and ("[CONFIRM" in b["text"] and len(clean_text(b["text"])) < 3):
            continue
        kept.append(b)
    # remove the Directions placeholder paragraph, keep the section heading
    kept = [b for b in kept if not (b["type"] == "p" and b["text"].startswith("From the Tiruppur railway station"))]
    body, used = render_blocks(kept, p.get("links", []), skip_first_para=False)
    main = page_hero("/contact/", p, lead, HERO_IMAGE["/contact/"][0], HERO_IMAGE["/contact/"][1])
    main += CONTACT_EXTRA
    main += '<section class="section"><div class="container content">%s%s</div></section>' % (body, related_links(p, used))
    main += cta_band("Send your requirement on WhatsApp now.")
    return main


HOME_GALLERY = [
    ("assets/manufacturing/production-floor/production-line.jpg", "Stitching section at the Tiruppur manufacturing unit"),
    ("assets/manufacturing/stitching/stitching-section.jpg", "Garment production floor at Your Choice Garments in Tiruppur"),
    ("assets/manufacturing/finishing/finishing-packing.jpg", "Bulk T-shirts folded and packed for dispatch"),
    ("assets/products/polo/polo-tee-navy-pocket.jpg", "Round neck and polo T-shirts from the Tiruppur range"),
]


def build_home(p):
    lead, rest = split_intro(p["blocks"])
    blocks = strip_request_quote(list(rest))
    cta_text = next((clean_text(b["text"]) for b in p["blocks"] if b["type"] == "cta"), "")
    # "How a Bulk Order Works" already holds the steps; no separate CTA block on home
    gallery = "".join('<figure><img src="/%s" alt="%s" width="%d" height="%d" loading="lazy"><figcaption>%s</figcaption></figure>' % (
        src, esc(alt), *img_size(src), esc(alt)) for src, alt in HOME_GALLERY)
    hero = """<section class="hero" aria-label="Your Choice Garments introduction">
 <div class="hero-slides" id="heroSlides">
  <div class="hero-slide active" style="background-image:url('/assets/manufacturing/production-floor/unit-overview.jpg')"></div>
  <div class="hero-slide" style="background-image:url('/assets/manufacturing/production-floor/production-line.jpg')"></div>
  <div class="hero-slide" style="background-image:url('/assets/manufacturing/stitching/stitching-section.jpg')"></div>
  <div class="hero-slide" style="background-image:url('/assets/manufacturing/quality-check/quality-check.jpg')"></div>
  <div class="hero-slide" style="background-image:url('/assets/manufacturing/finishing/finishing-packing.jpg')"></div>
 </div>
 <div class="container"><div class="hero-inner">
  <p class="eyebrow">Tiruppur, India · Garment Manufacturing</p>
  <h1>T-Shirt and Knitwear Manufacturer in Tiruppur</h1>
  <p>%s</p>
  <div class="hero-ctas">
   <a class="btn btn-primary" href="/products/">Explore Products</a>
   <a class="btn btn-outline" href="%s" target="_blank" rel="noopener">Request a Quote</a>
  </div>
  <div class="hero-meta">
   <span><b>Since 2017</b> · Tiruppur unit</span>
   <span><b>GST</b> 33BKVPS2819B1Z0</span>
   <span><b>IndiaMART</b> TrustSeal verified</span>
  </div>
 </div></div>
 <div class="hero-dots" id="heroDots" aria-label="Hero images"></div>
</section>

<div class="strip"><div class="marquee">
 <span>Round Neck T-Shirts</span><span>Oversized T-Shirts</span><span>Polo T-Shirts</span><span>Polyester Sports T-Shirts</span><span>Full Sleeve T-Shirts</span><span>Hoodies</span><span>Sweatshirts</span><span>Custom Printing</span><span>Private Label</span>
 <span>Round Neck T-Shirts</span><span>Oversized T-Shirts</span><span>Polo T-Shirts</span><span>Polyester Sports T-Shirts</span><span>Full Sleeve T-Shirts</span><span>Hoodies</span><span>Sweatshirts</span><span>Custom Printing</span><span>Private Label</span>
</div></div>
""" % (esc(lead), wa_link(QUOTE_MSG))

    # split content: unit section gets the photo gallery
    body, used = render_blocks(blocks, p.get("links", []))
    gallery_html = '<div class="about-gallery home-gallery">%s</div>' % gallery
    body = body.replace("<h2>Inside Our Tiruppur Unit</h2>", "<h2>Inside Our Tiruppur Unit</h2>" + gallery_html, 1)
    main = hero + '<section class="section"><div class="container content">%s%s</div></section>' % (body, related_links(p, used))
    main += cta_band("Need wholesale garments from Tiruppur? Tell us quantity, style, sizes, colours and any branding requirement. We will respond with options and a quotation.")
    main += """<script>
document.addEventListener('DOMContentLoaded',function(){
 var slides=[].slice.call(document.querySelectorAll('.hero-slide'));
 var dots=document.getElementById('heroDots'); if(!slides.length||!dots) return;
 var i=0,timer;
 slides.forEach(function(_,n){var b=document.createElement('button');b.className='hero-dot'+(n===0?' active':'');b.setAttribute('aria-label','Show slide '+(n+1));b.onclick=function(){show(n);restart();};dots.appendChild(b);});
 function show(n){slides[i].classList.remove('active');dots.children[i].classList.remove('active');i=n;slides[i].classList.add('active');dots.children[i].classList.add('active');}
 function restart(){clearInterval(timer);timer=setInterval(function(){show((i+1)%slides.length);},6000);}
 restart();
});
</script>"""
    return main


def build_portfolio(p):
    lead, rest = split_intro(p["blocks"])
    # the last table row is an editorial template note, not a scenario
    kept = []
    for b in strip_request_quote(rest):
        if b["type"] == "table":
            b = dict(b, rows=[r for r in b["rows"] if not r[0].startswith("Template for real case studies")])
        kept.append(b)
    body, used = render_blocks(kept, p.get("links", []))
    for label, url in PRODUCT_LABEL.items():
        body = body.replace("<td>%s</td>" % esc(label),
                            '<td><a href="%s">%s</a></td>' % (url, esc(label)))
    parts = open(os.path.join(ROOT, "tools", "portfolio_parts.html"), encoding="utf-8").read()
    style = parts.split("<!-- STYLE -->")[1].split("<!-- GALLERY -->")[0]
    gallery = parts.split("<!-- GALLERY -->")[1].split("<!-- LIGHTBOX -->")[0]
    lightbox = parts.split("<!-- LIGHTBOX -->")[1]

    main = page_hero("/portfolio/", p, lead, HERO_IMAGE["/portfolio/"][0], HERO_IMAGE["/portfolio/"][1])
    main += '<section class="section"><div class="container content">%s%s</div></section>' % (body, related_links(p, used))
    main += gallery
    main += cta_band("Brief us on your own order. Tell us the garment, quantity, sizes, colours and branding, and we will respond with options and a quotation.")
    main += lightbox
    return style + main


BUILDERS = {
    "/": build_home,
    "/products/": build_products,
    "/blog/": build_blog_index,
    "/contact/": build_contact,
    "/portfolio/": build_portfolio,
}

# --------------------------------------------------------------------------- write

def write_page(url, body):
    path = os.path.join(ROOT, *[s for s in url.split("/") if s], "index.html")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    image = PRODUCT_IMAGE.get(url, HERO_IMAGE.get(url, ("assets/brand/your-choice-garments-logo-transparent.png", "")))[0]
    p = by_url[url]
    head = HEAD.format(
        title=esc(p["seoTitle"]),
        desc=esc(p["metaDescription"]),
        robots="index,follow",
        site=SITE, url=url,
        ogtype="article" if url in BLOG_URLS else "website",
        image=image,
        schema=json.dumps(schema_graph(url, p, image), ensure_ascii=False),
        main=body, scripts="",
    )
    open(path, "w", encoding="utf-8", newline="\n").write(head)
    return path


def write_sitemap(urls):
    rows = []
    for u in urls:
        rows.append("  <url><loc>%s%s</loc><lastmod>2026-11-30</lastmod></url>" % (SITE, u))
    xml = ('<?xml version="1.0" encoding="UTF-8"?>\n'
           '<urlset xmlns="http://www.w3.org/1999/sitemap-image/1.1 http://www.sitemaps.org/schemas/sitemap/1.0">\n'
           + "\n".join(rows) + "\n</urlset>\n")
    # keep the standard sitemap namespace (image namespace is optional)
    xml = xml.replace('xmlns="http://www.w3.org/1999/sitemap-image/1.1 http://www.sitemaps.org/schemas/sitemap/1.0"',
                      'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"')
    open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8", newline="\n").write(xml)
    open(os.path.join(ROOT, "robots.txt"), "w", encoding="utf-8", newline="\n").write(
        "User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n" % SITE)


def main():
    built = []
    for p in pages:
        url = p["url"]
        if url == "/hac/":
            continue  # hand-built from the existing HAC page
        body = BUILDERS.get(url, build_standard)(p)
        built.append(write_page(url, body))
    write_sitemap([p["url"] for p in pages])
    print("built", len(built), "pages")
    for b in built:
        print(" ", os.path.relpath(b, ROOT))


if __name__ == "__main__":
    main()
