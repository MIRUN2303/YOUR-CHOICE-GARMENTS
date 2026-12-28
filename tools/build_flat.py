"""Build the new editorial pages as flat .html files using the site's own layout classes.

Run: python tools/build_flat.py
Keeps existing hand-built pages (home, about, products, wholesale, portfolio, contact,
customisation, blog index, HAC) untouched.
"""
import html
import json
import os
import re
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "tools", "site_content.json")
SITE = "https://www.ycgarments.in"
WA = "917948549522"

pages = json.load(open(DATA, encoding="utf-8"))
by_url = {p["url"]: p for p in pages}

FILE = {
    "/t-shirts/": "tshirts.html",
    "/t-shirts/round-neck/": "round-neck-t-shirts.html",
    "/t-shirts/oversized/": "oversized-t-shirts.html",
    "/t-shirts/polo/": "polo-t-shirts.html",
    "/t-shirts/polyester-sports/": "polyester-sports-t-shirts.html",
    "/t-shirts/full-sleeve/": "full-sleeve-t-shirts.html",
    "/t-shirts/boys-cotton/": "boys-cotton-t-shirts.html",
    "/winter-wear/": "winter-wear.html",
    "/winter-wear/hoodies/": "hoodies.html",
    "/winter-wear/sweatshirts/": "sweatshirts.html",
    "/customisation/": "customisation.html",
    "/customisation/custom-printed-t-shirts/": "custom-printed-t-shirts.html",
    "/private-label/": "private-label.html",
    "/wholesale-t-shirts-tamil-nadu/": "wholesale-t-shirts-tamil-nadu.html",
    "/manufacturing/": "manufacturing.html",
}

LABEL = {
    "/": "Home", "/about/": "About Us", "/products/": "Products",
    "/t-shirts/": "T-Shirts", "/t-shirts/round-neck/": "Round Neck T-Shirts",
    "/t-shirts/oversized/": "Oversized T-Shirts", "/t-shirts/polo/": "Polo T-Shirts",
    "/t-shirts/polyester-sports/": "Polyester Sports T-Shirts",
    "/t-shirts/full-sleeve/": "Full Sleeve T-Shirts", "/t-shirts/boys-cotton/": "Boys Cotton T-Shirts",
    "/winter-wear/": "Winter Wear", "/winter-wear/hoodies/": "Hoodies",
    "/winter-wear/sweatshirts/": "Sweatshirts", "/customisation/": "Customisation",
    "/customisation/custom-printed-t-shirts/": "Custom Printed T-Shirts",
    "/private-label/": "Private Label", "/wholesale/": "Wholesale",
    "/wholesale-t-shirts-tamil-nadu/": "Wholesale Across Tamil Nadu",
    "/manufacturing/": "Manufacturing", "/portfolio/": "Portfolio", "/blog/": "Blog",
    "/contact/": "Contact", "/hac/": "HAC",
}

PARENT = {
    "/t-shirts/": "/products/", "/t-shirts/round-neck/": "/t-shirts/",
    "/t-shirts/oversized/": "/t-shirts/", "/t-shirts/polo/": "/t-shirts/",
    "/t-shirts/polyester-sports/": "/t-shirts/", "/t-shirts/full-sleeve/": "/t-shirts/",
    "/t-shirts/boys-cotton/": "/t-shirts/", "/winter-wear/": "/products/",
    "/winter-wear/hoodies/": "/winter-wear/", "/winter-wear/sweatshirts/": "/winter-wear/",
    "/customisation/": "/", "/customisation/custom-printed-t-shirts/": "/customisation/",
    "/private-label/": "/customisation/", "/wholesale-t-shirts-tamil-nadu/": "/wholesale/",
    "/manufacturing/": "/",
}

PRODUCT_IMG = {
    "/t-shirts/round-neck/": ("assets/products/t-shirts/regular-fit-tee-navy.jpg", "Plain round neck T-shirt made in Tiruppur"),
    "/t-shirts/oversized/": ("assets/products/oversized/oversized-tee-black.jpg", "Oversized T-shirt in a relaxed fit, made in Tiruppur"),
    "/t-shirts/polo/": ("assets/products/polo/polo-tee-navy-pocket.jpg", "Cotton polo T-shirt with collar and placket"),
    "/t-shirts/polyester-sports/": ("assets/products/performance/performance-jersey-full-sleeve-black.jpg", "Polyester performance jersey made for team wear"),
    "/t-shirts/full-sleeve/": ("assets/products/full-sleeve/full-sleeve-quarter-zip-black.jpg", "Full sleeve pullover made in Tiruppur"),
    "/t-shirts/boys-cotton/": ("assets/products/t-shirts/regular-fit-tee-navy.jpg", "Cotton T-shirt from the Tiruppur knitwear range"),
    "/t-shirts/": ("assets/products/t-shirts/regular-fit-tee-navy.jpg", "Wholesale T-shirts made in Tiruppur"),
    "/winter-wear/": ("assets/products/hoodies/hoodie-black.jpg", "Hoodies and sweatshirts made in Tiruppur"),
    "/winter-wear/hoodies/": ("assets/products/hoodies/hoodie-black.jpg", "Pullover hoodie with kangaroo pocket, made in Tiruppur"),
    "/winter-wear/sweatshirts/": ("assets/products/sweatshirts/sweatshirt-pocket-taupe.jpg", "Kangaroo-pocket sweatshirt made in Tiruppur"),
    "/customisation/": ("assets/products/custom-printed/custom-printed-tee-maroon.jpg", "Custom printed T-shirts ready for dispatch from Tiruppur"),
    "/customisation/custom-printed-t-shirts/": ("assets/products/custom-printed/custom-printed-tee-maroon.jpg", "Maroon custom printed T-shirt with white botanical screen print, produced in Tiruppur"),
    "/private-label/": ("assets/products/t-shirts/regular-fit-tee-navy.jpg", "Cotton T-shirt ready for private label branding"),
    "/wholesale-t-shirts-tamil-nadu/": ("assets/manufacturing/packing/packing.jpg", "Garments packed for dispatch from Tiruppur"),
    "/manufacturing/": ("assets/manufacturing/production-floor/production-line.jpg", "Garment production line at the Your Choice Garments unit in Tiruppur"),
}

CHILDREN = {
    "/t-shirts/": ["/t-shirts/round-neck/", "/t-shirts/oversized/", "/t-shirts/polo/",
                   "/t-shirts/polyester-sports/", "/t-shirts/full-sleeve/", "/t-shirts/boys-cotton/"],
    "/winter-wear/": ["/winter-wear/hoodies/", "/winter-wear/sweatshirts/"],
    "/customisation/": ["/customisation/custom-printed-t-shirts/", "/private-label/"],
}

PRODUCT_URLS = {u for u in PRODUCT_IMG if u.startswith("/t-shirts/") or u.startswith("/winter-wear/")}
SERVICE_URLS = {"/customisation/", "/customisation/custom-printed-t-shirts/", "/private-label/"}

TARGET = {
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
}

GLOBAL_LINKS = [
    ("Wholesale page", "/wholesale/"), ("Manufacturing page", "/manufacturing/"),
    ("Customisation page", "/customisation/"), ("Private Label page", "/private-label/"),
    ("Tamil Nadu wholesale page", "/wholesale-t-shirts-tamil-nadu/"),
    ("Portfolio page", "/portfolio/"), ("Contact page", "/contact/"),
    ("T-Shirts hub", "/t-shirts/"), ("Winter Wear hub", "/winter-wear/"),
    ("Round Neck T-Shirts", "/t-shirts/round-neck/"), ("Oversized T-Shirts", "/t-shirts/oversized/"),
    ("Polo T-Shirts", "/t-shirts/polo/"), ("Polyester Sports T-Shirts", "/t-shirts/polyester-sports/"),
    ("Full Sleeve T-Shirts", "/t-shirts/full-sleeve/"), ("Boys Cotton T-Shirts", "/t-shirts/boys-cotton/"),
    ("Hoodies", "/winter-wear/hoodies/"), ("Sweatshirts", "/winter-wear/sweatshirts/"),
    ("Custom Printed T-Shirts", "/customisation/custom-printed-t-shirts/"),
    ("Wholesale &amp; bulk orders", "/wholesale/"), ("Private Label", "/private-label/"),
]

CONFIRM = re.compile(r"\s?\[CONFIRM[^\]]*\]")
DROP = re.compile(r"[^.]*\b51 to 100 people\b[^.]*\.\s?")
CTA_START = re.compile(r"(?:Not sure|Ready to|Planning|Need |Share your|Send your|Tell us|Browse our|See our)")


def esc(t):
    return html.escape(t, quote=True)


def clean(t):
    t = DROP.sub("", t)
    t = CONFIRM.sub("", t)
    t = re.sub(r"\s{2,}", " ", t)
    t = re.sub(r"^[\s·,;:]+", "", t)
    return t.strip()


def wa(msg):
    return "https://wa.me/%s?text=%s" % (WA, urllib.parse.quote(msg, safe=""))


QUOTE = "Hello Your Choice Garments, I would like a bulk quotation. Garment:  Quantity:  Sizes:  Colours:  Branding:  Delivery location: "


def url_of(u):
    return FILE.get(u) or {
        "/": "index.html", "/about/": "about.html", "/products/": "products.html",
        "/wholesale/": "wholesale.html", "/portfolio/": "portfolio.html",
        "/blog/": "blog.html", "/contact/": "contact.html", "/hac/": "hac.html",
    }.get(u, "index.html")


def label(u):
    if u in LABEL:
        return LABEL[u]
    p = by_url.get(u)
    return p["h1"] if p else u.strip("/").replace("-", " ").title()


def linkify(text, page_links, used):
    pairs = [(l["anchor"], TARGET.get(l["target"].strip().lower(), "")) for l in page_links]
    pairs += GLOBAL_LINKS
    pairs += [("blog", "/blog/"), ("case study", "/portfolio/")]
    out = text
    for anchor, url in pairs:
        if not url or used.get(anchor):
            continue
        if url_of(url) == used.get("__self__"):
            continue
        pat = re.compile(r"(?<![\w>])" + re.escape(anchor) + r"(?![\w<])", re.IGNORECASE)
        m = pat.search(out)
        if not m:
            continue
        out = out[:m.start()] + '<a href="%s">%s</a>' % (url_of(url), m.group(0)) + out[m.end():]
        used[anchor] = True
    return out


def split_chunks(blocks):
    """Return (intro_paragraphs, [{heading, blocks}])."""
    intro, chunks, cur = [], [], None
    for b in blocks:
        if b["type"] == "cta":
            continue
        if b["type"] == "h2":
            if cur:
                chunks.append(cur)
            cur = {"heading": b["text"], "blocks": []}
            continue
        if b["type"] == "faq":
            if cur:
                chunks.append(cur)
            chunks.append({"heading": "Frequently Asked Questions", "blocks": [b]})
            cur = None
            continue
        if b["type"] == "table" and b.get("heading") and not (cur and cur["blocks"] == [] and cur["heading"] == b["heading"]):
            if cur:
                chunks.append(cur)
            chunks.append({"heading": b["heading"], "blocks": [b]})
            cur = None
            continue
        if cur:
            cur["blocks"].append(b)
        else:
            intro.append(b)
    if cur:
        chunks.append(cur)
    return intro, chunks


def render_body(blocks, page_links, used):
    out = []
    for b in blocks:
        t = b["type"]
        if t == "p":
            text = clean(b["text"])
            if text:
                out.append("<p>%s</p>" % linkify(esc(text), page_links, used))
        elif t == "h3":
            out.append("<h3>%s</h3>" % esc(b["text"]))
        elif t == "caption":
            out.append('<p class="scenario-caption">%s</p>' % esc(clean(b["text"])))
        elif t in ("ul", "ol"):
            items = [clean(i) for i in b["items"] if clean(i)]
            if items:
                tag = "ul" if t == "ul" else "ol"
                out.append("<%s>%s</%s>" % (tag, "".join(
                    "<li>%s</li>" % linkify(esc(i), page_links, used) for i in items), tag))
        elif t == "table":
            rows = b["rows"]
            head = rows[0]
            body = rows[1:]
            kv = len(head) == 2 and b.get("heading") == "Verified Business Details"
            if kv:
                trs = "".join('<tr><th scope="row">%s</th><td>%s</td></tr>' % (
                    esc(clean(r[0])), linkify(esc(clean(r[1])), page_links, used)) for r in rows)
                out.append('<div class="table-wrap"><table class="content-table"><tbody>%s</tbody></table></div>' % trs)
            else:
                th = "".join("<th>%s</th>" % esc(c) for c in head)
                trs = []
                for r in body:
                    cells = "".join("<td>%s</td>" % linkify(esc(clean(c)), page_links, used) for c in r)
                    trs.append("<tr>%s</tr>" % cells)
                out.append('<div class="table-wrap"><table class="content-table"><thead><tr>%s</tr></thead>'
                           "<tbody>%s</tbody></table></div>" % (th, "".join(trs)))
        elif t == "faq":
            rows = []
            for i in b["items"]:
                q, a = clean(i["q"]), clean(i["a"])
                # a closing CTA sentence can be glued to the last answer; keep it out of the FAQ
                m = re.search(r"\s(?=(?:%s)[^.?!]*(?:[.?!]|$))" % CTA_START.pattern, a)
                if m:
                    a = a[:m.start()].strip()
                if q and a:
                    rows.append("<details><summary>%s</summary><p>%s</p></details>" % (esc(q), esc(a)))
            if rows:
                out.append('<div class="faq">%s</div>' % "".join(rows))
    return "\n".join(out)


def breadcrumb(url, is_blog=False):
    trail = [("/", "Home")]
    if is_blog:
        trail.append(("/blog/", "Blog"))
    else:
        cur = url
        chain = []
        while cur and cur != "/":
            chain.append(cur)
            cur = PARENT.get(cur)
        for u in reversed(chain):
            trail.append((u, label(u)))
    parts = []
    for i, (u, name) in enumerate(trail):
        if i == len(trail) - 1:
            parts.append("<span>%s</span>" % esc(name))
        else:
            parts.append('<a href="%s">%s</a>' % (url_of(u), esc(name)))
    return '<p class="breadcrumb">%s</p>' % " / ".join(parts)


def head(title, desc, url, image, schema, robots="index,follow", og="website"):
    return """<!DOCTYPE html><html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>%s</title>
<meta name="description" content="%s">
<meta name="robots" content="%s">
<link rel="canonical" href="%s/%s">
<meta property="og:type" content="%s">
<meta property="og:site_name" content="Your Choice Garments">
<meta property="og:title" content="%s">
<meta property="og:description" content="%s">
<meta property="og:url" content="%s/%s">
<meta property="og:image" content="%s/%s">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="image" href="%s" fetchpriority="high">
<link rel="stylesheet" href="css/styles.css">
<link rel="stylesheet" href="css/im-trust.css">
<script defer src="js/config.js"></script>
<script defer src="js/common.js"></script>
<script defer src="js/specular.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap" rel="stylesheet">
<link rel="icon" type="image/png" href="assets/brand/favicon-white.png"><link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png">
<script type="application/ld+json">%s</script>
</head><body>
<div id="site-header"></div>
""" % (esc(title), esc(desc), robots, SITE, url, og, esc(title), esc(desc), SITE, url,
       SITE, image, image, json.dumps(schema, ensure_ascii=False))


def cta_band(text):
    return """
<section class="cta-band"><div class="container">
 <div><h2>Request a quote</h2><p>%s</p></div>
 <div class="ctas"><a class="btn btn-primary" href="%s" target="_blank" rel="noopener">WhatsApp Quote</a><a class="btn btn-outline" href="contact.html">Contact Us</a></div>
</div></section>
<div id="site-footer"></div>
</body></html>""" % (esc(clean(text)), wa(QUOTE))


def related_html(page, used):
    seen, out = set(), []
    for l in page.get("links", []):
        u = TARGET.get(l["target"].strip().lower())
        if not u or u in seen or u == page["url"]:
            continue
        seen.add(u)
        out.append('<a href="%s">%s</a>' % (url_of(u) or "products.html", esc(label(u))))
    if len(out) < 2:
        for u in ("/products/", "/wholesale/", "/contact/"):
            if u != page["url"] and u not in seen:
                out.append('<a href="%s">%s</a>' % (url_of(u) or "products.html", esc(label(u))))
                seen.add(u)
    return '<div class="related"><span class="related-title">Related</span>%s</div>' % "".join(out)


def child_cards(urls):
    cards = []
    for u in urls:
        if u not in PRODUCT_IMG:
            continue
        img, alt = PRODUCT_IMG[u]
        cards.append("""<article class="pcard">
<a class="thumb" href="%s" aria-label="View %s"><img src="%s" alt="%s" loading="lazy"></a>
<div class="body"><div><h3>%s</h3><p style="font-size:12px;color:var(--muted)">Wholesale knitwear</p></div>
<p>Made in Tiruppur, supplied in bulk.</p>
<div class="actions"><a class="btn btn-ghost" href="%s">View %s</a></div></div>
</article>""" % (FILE[u], esc(label(u)), img, esc(alt), esc(label(u)), FILE[u], esc(label(u))))
    return '<div class="product-grid" style="margin-top:32px">%s</div>' % "".join(cards)


def schema_for(page, image):
    url, title = page["url"], page["h1"]
    trail = [("/", "Home")]
    cur = page["url"]
    chain = []
    while cur and cur != "/":
        chain.append(cur)
        cur = PARENT.get(cur)
    for u in reversed(chain):
        trail.append((u, label(u)))
    graph = [{
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n,
             "item": SITE + "/" + (FILE.get(u) or ("index.html" if u == "/" else "products.html"))}
            for i, (u, n) in enumerate(trail)
        ],
    }]
    if url in PRODUCT_URLS:
        graph.append({"@type": "Product", "name": title, "description": page["metaDescription"],
                      "image": SITE + "/" + image, "category": "Wholesale knitwear",
                      "brand": {"@type": "Brand", "name": "Your Choice Garments"},
                      "manufacturer": {"@type": "Organization", "name": "Your Choice Garments", "url": SITE + "/"},
                      "url": SITE + "/" + FILE[url]})
    if url in SERVICE_URLS:
        graph.append({"@type": "Service", "name": title, "description": page["metaDescription"],
                      "serviceType": "Garment customisation and private label manufacturing",
                      "provider": {"@type": "LocalBusiness", "name": "Your Choice Garments",
                                   "telephone": "+" + WA, "url": SITE + "/"},
                      "areaServed": "Tamil Nadu", "url": SITE + "/" + FILE[url]})
    return {"@context": "https://schema.org", "@graph": graph}


def icon_cards(blocks, page_links, used):
    cards = []
    for b in blocks:
        for it in b.get("items", []):
            txt = clean(it)
            if not txt:
                continue
            cards.append('<div class="card icon-card"><div class="ico">%02d</div><p>%s</p></div>' % (
                len(cards) + 1, linkify(esc(txt), page_links, used)))
    return '<div class="grid grid-3 cards-grid%s">%s</div>' % (" cards-5" if len(cards) == 5 else "", "".join(cards))


STEP_ICONS = [
    '<path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5z"/><path d="M8 10h8M8 14h5"/>',
    '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
    '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    '<path d="M21 8v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/><path d="m9 11 3 3L22 4"/>',
    '<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
]


def tick_list(blocks, page_links, used):
    items = []
    for b in blocks:
        for it in b.get("items", []):
            txt = clean(it)
            if txt:
                items.append("<li>%s</li>" % linkify(esc(txt), page_links, used))
    return '<ul class="ticks">%s</ul>' % "".join(items)


STYLE_TIER = re.compile(r"\s*(Budget-friendly|Premium)\.?\s*$")


def style_cards(blocks):
    rows = []
    labels = sorted(((u, n) for u, n in LABEL.items() if u in FILE), key=lambda kv: -len(kv[1]))
    for b in blocks:
        for it in b.get("items", []):
            txt = clean(it)
            m = STYLE_TIER.search(txt)
            tier = m.group(1) if m else ""
            body = txt[:m.start()].strip() if m else txt
            url, name = "", ""
            for u, n in labels:
                if body.startswith(n):
                    url, name = u, n
                    break
            desc = ("These " + body[len(name):].lstrip()) if name else body
            rows.append('<tr><td><a href="%s">%s</a></td><td>%s</td><td>%s</td></tr>' % (
                FILE[url] if url else "products.html", esc(name or body), esc(desc),
                '<span class="style-tier %s">%s</span>' % (tier.lower().replace("-", ""), tier) if tier else ""))
    return ('<div class="table-wrap"><table class="content-table style-table"><thead><tr>'
            '<th>Style</th><th>What it covers</th><th>Tier</th></tr></thead><tbody>%s</tbody></table></div>'
            % "".join(rows))


def step_cards(table, page_links, used):
    rows = table["rows"][1:]
    icons = STEP_ICONS
    cards = []
    for i, row in enumerate(rows):
        title = clean(re.sub(r"^\d+\.\s*", "", row[0]))
        desc = linkify(esc(clean(row[1])), page_links, used)
        cards.append('<article class="flow-card"><div class="flow-top"><span class="flow-num">%02d</span>'
                     '<span class="flow-ico" aria-hidden="true"><svg viewBox="0 0 24 24">%s</svg></span></div>'
                     '<h3>%s</h3><p>%s</p></article>' % (i + 1, icons[i % len(icons)], esc(title), desc))
    return '<div class="flow-grid%s">%s</div>' % (" steps-5" if len(rows) == 5 else "", "".join(cards))


def build_page(page):
    url = page["url"]
    image, alt = PRODUCT_IMG.get(url, ("assets/brand/your-choice-garments-logo-transparent.png", "Your Choice Garments"))
    intro, chunks = split_chunks(page["blocks"])
    lead = " ".join(clean(b["text"]) for b in intro if b["type"] == "p")
    if not lead:
        lead = clean(page["metaDescription"])
    used = {"__self__": FILE.get(url, "")}

    body = ['<section class="page-hero" data-deco="hero-%s"><div class="container">' % esc(url.strip("/").replace("/", "-") or "home"),
            breadcrumb(url),
            '<p class="eyebrow">%s</p>' % esc(label(url)),
            "<h1>%s</h1>" % esc(page["h1"]),
            "<p>%s</p>" % esc(lead),
            '<div class="btn-row" style="margin-top:26px"><a class="btn btn-primary" href="%s" target="_blank" rel="noopener">Request a Quote</a><a class="btn btn-outline" href="contact.html">Contact Us</a></div>' % wa(QUOTE),
            "</div></section>"]

    # first section: image + first content chunk
    first = chunks[0] if chunks else None
    first_step = None
    style_list = None
    bg = ""
    if first:
        first_step = next((b for b in first["blocks"] if b["type"] == "table" and b["rows"] and b["rows"][0][0] in ("Step", "Stage")), None)
        style_list = next((b for b in first["blocks"] if b["type"] == "ul" and len(b.get("items", [])) >= 4
                           and all(STYLE_TIER.search(clean(i)) for i in b["items"])), None)
    if first_step:
        bg = " section-grey"
        body.append('<section class="section section-grey"><div class="container"><div class="section-head"><div><p class="eyebrow">Workflow</p><h2>%s</h2></div><a href="enquiry.html">Start a wholesale enquiry &rarr;</a></div>%s</div></section>' % (esc(first["heading"]), step_cards(first_step, page.get("links", []), used)))
    elif first and style_list:
        inner = style_cards([style_list]) if style_list else '<div class="prose">%s</div>' % render_body(first["blocks"], page.get("links", []), used)
        body.append('<section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Overview</p><h2>%s</h2></div><a href="products.html">All products &rarr;</a></div>'
                    '<div class="split style-split"><div>%s</div><div class="split-media"><img src="%s" alt="%s" fetchpriority="high"><div class="stamp">Made in Tiruppur<small>Wholesale &amp; bulk</small></div></div></div>'
                    '</div></section>' % (esc(first["heading"]), inner, image, esc(alt)))
    else:
        body.append('<section class="section"><div class="container split page-split">')
        body.append('<div class="split-media"><img src="%s" alt="%s" fetchpriority="high"><div class="stamp">Made in Tiruppur<small>Wholesale &amp; bulk</small></div></div>' % (image, esc(alt)))
        body.append("<div>")
        if first:
            body.append('<p class="eyebrow">Overview</p><h2>%s</h2>' % esc(first["heading"]))
            lists = [b for b in first["blocks"] if b["type"] in ("ul", "ol")]
            has_table = any(b["type"] == "table" for b in first["blocks"])
            if lists and not has_table and sum(len(b.get("items", [])) for b in lists) <= 6:
                body.append(tick_list(lists, page.get("links", []), used))
                rest = [b for b in first["blocks"] if b["type"] not in ("ul", "ol")]
                if rest:
                    body.append('<div class="prose">%s</div>' % render_body(rest, page.get("links", []), used))
            else:
                body.append('<div class="prose">%s</div>' % render_body(first["blocks"], page.get("links", []), used))
        body.append("</div></div></section>")

    if url in CHILDREN:
        bg = " section-grey"
        body.append('<section class="section section-grey"><div class="container"><div class="section-head"><div><p class="eyebrow">Explore</p><h2>Styles in this range</h2></div><a href="products.html">All products →</a></div>%s</div></section>' % child_cards(CHILDREN[url]))

    for i, ch in enumerate(chunks[1:], start=0):
        heading = ch["heading"]
        if heading == "Request a Quote":
            continue
        if heading == "Frequently Asked Questions":
            faq = render_body(ch["blocks"], page.get("links", []), used)
            faq = faq.replace('<div class="faq">', '', 1)
            if faq.endswith("</div>"):
                faq = faq[:-6]
            body.append('<section class="section%s"><div class="container"><div class="section-head"><div><p class="eyebrow">Questions</p><h2>Frequently asked questions</h2></div></div><div class="faq" style="max-width:860px">%s</div></div></section>' % (" section-grey" if bg != " section-grey" else "", faq))
            bg = " section-grey" if bg != " section-grey" else ""
            continue
        palette = [" section-grey", "", " section-navy", " section-grey", ""][(i + (1 if url in CHILDREN else 0)) % 5]
        if palette == bg and palette != " section-navy":
            palette = "" if bg else " section-grey"
        kind = "details" if palette != " section-navy" else "why us"
        step_table = next((b for b in ch["blocks"] if b["type"] == "table" and b["rows"] and b["rows"][0][0] in ("Step", "Stage")), None)
        lists = [b for b in ch["blocks"] if b["type"] in ("ul", "ol")]
        has_table = any(b["type"] == "table" for b in ch["blocks"])
        if step_table:
            inner = step_cards(step_table, page.get("links", []), used)
            rest = [b for b in ch["blocks"] if b is not step_table]
            if rest:
                inner += '<div class="prose" style="margin-top:26px">%s</div>' % render_body(rest, page.get("links", []), used)
            palette = "" if bg == " section-grey" else " section-grey"
        elif lists and not has_table and sum(len(b.get("items", [])) for b in lists) <= 6:
            inner = icon_cards(lists, page.get("links", []), used)
            rest = [b for b in ch["blocks"] if b["type"] not in ("ul", "ol")]
            if rest:
                inner += '<div class="prose" style="margin-top:26px">%s</div>' % render_body(rest, page.get("links", []), used)
        else:
            inner = '<div class="prose">%s</div>' % render_body(ch["blocks"], page.get("links", []), used)
        if palette == " section-navy":
            inner = ('<div class="split navy-split"><div><p class="eyebrow">%s</p><h2>%s</h2>%s</div>'
                     '<div class="split-media"><img src="%s" alt="%s" loading="lazy"><div class="stamp">Checked<small>Before dispatch</small></div></div></div>'
                     % (kind, esc(heading), inner, image, esc(alt)))
            body.append('<section class="section section-navy"><div class="container">%s</div></section>' % inner)
        else:
            body.append('<section class="section%s"><div class="container"><div class="section-head" style="margin-bottom:26px"><div><p class="eyebrow">%s</p><h2>%s</h2></div></div>%s</div></section>' % (
                palette, kind, esc(heading), inner))
        bg = palette


    body.append('<section class="section-sm"><div class="container">%s</div></section>' % related_html(page, used))
    cta = next((clean(b["text"]) for b in page["blocks"] if b["type"] == "cta"), "")
    if not cta:
        cta = "Tell us the garment, quantity, sizes and colours and we will reply with options and a quotation."
    body.append(cta_band(cta))

    title = page["seoTitle"]
    desc = page["metaDescription"]
    out = head(title, desc, FILE[url], image, schema_for(page, image)) + "\n".join(body)
    open(os.path.join(ROOT, FILE[url]), "w", encoding="utf-8", newline="\n").write(out)
    return FILE[url]


def build_blog(page):
    slug = page["url"].strip("/").split("/")[-1]
    fname = "blog-%s.html" % slug
    img = "assets/blog/blog-%d.jpg" % (1 + (page["number"] % 6))
    if img.endswith("blog-2.jpg"):
        img = "assets/manufacturing/production-floor/unit-overview.jpg"
    intro, chunks = split_chunks(page["blocks"])
    lead = " ".join(clean(b["text"]) for b in intro if b["type"] == "p") or clean(page["metaDescription"])
    used = {"__self__": FILE.get(page["url"], "")}
    body = ['<section class="page-hero" data-deco="hero-blog-post"><div class="container">',
            breadcrumb(page["url"], is_blog=True),
            '<p class="eyebrow">Blog · Sourcing guide</p>',
            "<h1>%s</h1>" % esc(page["h1"]),
            '<p>%s</p>' % esc(lead),
            '</div></section>',
            '<article class="section"><div class="container blog-layout">',
            '<div class="article-body" style="max-width:none">',
            '<img src="%s" alt="%s" style="width:100%%;border-radius:var(--radius);margin:0 0 26px;aspect-ratio:16/9;object-fit:cover" fetchpriority="high">' % (img, esc(page["h1"]))]
    for i, ch in enumerate(chunks):
        if ch["heading"] == "Frequently Asked Questions":
            body.append('<h2>Frequently asked questions</h2><div class="prose">%s</div>' % render_body(ch["blocks"], page.get("links", []), used))
        else:
            body.append('<h2>%s</h2><div class="prose">%s</div>' % (esc(ch["heading"]), render_body(ch["blocks"], page.get("links", []), used)))
    body.append('<div class="related" style="margin-top:38px"><span class="related-title">Keep reading</span><a href="blog.html">All guides</a><a href="wholesale.html">Wholesale orders</a><a href="contact.html">Contact</a></div>')
    body.append('</div>')
    body.append('<aside class="blog-aside"><div class="card"><p class="eyebrow">Bulk orders</p><h3>Need garments made in Tiruppur?</h3><p>Send the garment, quantity, sizes, colours and branding. We reply with options and a quotation.</p><div class="actions" style="display:grid;gap:10px;margin-top:16px"><a class="btn btn-primary" href="%s" target="_blank" rel="noopener">WhatsApp Quote</a><a class="btn btn-ghost" href="contact.html">Contact Us</a></div></div><div class="card"><h4>Related pages</h4><p style="display:grid;gap:8px;margin-top:12px"><a href="wholesale.html">Wholesale &amp; bulk orders</a><a href="manufacturing.html">Manufacturing process</a><a href="tshirts.html">T-shirt range</a><a href="blog.html">All sourcing guides</a></p></div></aside>' % wa(QUOTE))
    body.append('</div></article>')
    body.append(cta_band("Ready to order? Send your requirement on WhatsApp."))

    trail = [{"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
             {"@type": "ListItem", "position": 2, "name": "Blog", "item": SITE + "/blog.html"},
             {"@type": "ListItem", "position": 3, "name": page["h1"], "item": SITE + "/" + fname}]
    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "BreadcrumbList", "itemListElement": trail},
        {"@type": "BlogPosting", "headline": page["h1"], "description": page["metaDescription"],
         "datePublished": "2026-11-30", "dateModified": "2026-11-30",
         "author": {"@type": "Organization", "name": "Your Choice Garments"},
         "publisher": {"@type": "Organization", "name": "Your Choice Garments", "url": SITE + "/"},
         "image": SITE + "/" + img,
         "mainEntityOfPage": {"@type": "WebPage", "@id": SITE + "/" + fname}},
    ]}
    out = head(page["seoTitle"], page["metaDescription"], fname, img, schema, og="article") + "\n".join(body)
    open(os.path.join(ROOT, fname), "w", encoding="utf-8", newline="\n").write(out)
    return fname


def main():
    built = []
    for u, f in FILE.items():
        if u == "/customisation/":
            continue  # hand-edited existing page
        if u in by_url:
            built.append(build_page(by_url[u]))
    for p in pages:
        if p["kind"] == "blog":
            built.append(build_blog(p))
    print("built", len(built), "files")
    for b in built:
        print(" ", b)


if __name__ == "__main__":
    main()
