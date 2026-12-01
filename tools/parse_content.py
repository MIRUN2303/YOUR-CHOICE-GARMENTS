"""Parse the approved page-content PDF (already extracted to text) into site_content.json.

Rules: keep copy verbatim, join PDF line wraps, recover flattened tables, capture the
"Links to place" / "Image alt text" instructions, and drop layout artefacts.
"""
import json
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

SRC = r"C:\Users\mirun\AppData\Local\Temp\opencode\YCG_Page_Content_v2.txt"
OUT = r"D:\web practice\YOUR CHOICE GARMENTS\tools\site_content.json"

NOISE = re.compile(r"^(===== PAGE \d+ =====|Your Choice Garments\s+·\s+Page Content v2|Page \d+)$")
LABELS = ["status", "url", "title", "meta", "h1", "keyword"]
LABEL_RX = {
    "status": re.compile(r"^Status$"),
    "url": re.compile(r"^URL$"),
    "title": re.compile(r"^Title tag \(\d+\)$"),
    "meta": re.compile(r"^Meta description \(\d+\)$"),
    "h1": re.compile(r"^H1$"),
    "keyword": re.compile(r"^Primary keyword$"),
}

TABLE_COLS = {
    "What We Manufacture": 2,
    "Verified Business Details": 2,
    "T-Shirts": 3,
    "Winter Wear": 3,
    "Custom & Private Label": 3,
    "Style Comparison": 4,
    "Hoodies and Sweatshirts Compared": 3,
    "Which Method Suits Which Job": 3,
    "Blank, Custom Print or Private Label?": 3,
    "Blank, Custom or Private Label?": 3,
    "What Tamil Nadu Buyers Order from Us": 3,
    "Sourcing Scenarios": 2,
    "Call or WhatsApp": 2,
    "Visit Our Unit in Tiruppur": 2,
}
COMPARE_RX = re.compile(r"^.+ vs .+$")

INSTR_RX = re.compile(r"^(Links to place:|Image alt text:|Schema:|Internal links)")
JUNK = {"Tier badge", "Tags", "Status", "URL", "H1", "Primary keyword"}
JUNK_RX = [re.compile(r"^H1:"), re.compile(r"^Title tag \("), re.compile(r"^Meta description \(")]


def is_noise(line):
    return bool(NOISE.match(line)) or line in JUNK or any(rx.match(line) for rx in JUNK_RX)


def is_block_start(line):
    return (
        line.startswith("H2 ·")
        or line.startswith("H3 ·")
        or line.startswith("• ")
        or bool(re.match(r"^\d+\.\s", line))
        or line.startswith("PAGE ")
        or line.startswith("BLOG POST ")
        or line == "Closing call to action"
        or bool(INSTR_RX.match(line))
    )


def parse_meta(chunk):
    """Metadata sits in the first lines of a page block."""
    head = chunk[:24]
    pos = {}
    for j, s in enumerate(head):
        for key in LABELS:
            if key not in pos and LABEL_RX[key].match(s):
                pos[key] = j
    if len(pos) < 6:
        return None, 0
    # values run from a label to the next label
    def value(key):
        start = pos[key] + 1
        end = min([p for p in pos.values() if p > pos[key]] or [len(chunk)])
        return " ".join(chunk[start:end]).strip()

    meta = {k: value(k) for k in LABELS}
    meta["keyword"] = " ".join(chunk[pos["keyword"] + 1:pos["keyword"] + 2]).strip()
    return meta, pos["keyword"] + 2


def join_text(lines, i):
    """Join wrapped PDF lines into one paragraph. Consumes lines[i] unconditionally."""
    if i >= len(lines):
        return "", i
    parts = [lines[i]]
    i += 1
    closed = bool(re.search(r'[.!?…]["”’)]?$', parts[0]))
    while not closed and i < len(lines):
        s = lines[i]
        if not s or is_block_start(s):
            break
        parts.append(s)
        i += 1
        closed = bool(re.search(r'[.!?…]["”’)]?$', s))
    return " ".join(parts).strip(), i


def join_item(lines, i):
    """Join a wrapped list item: only lower-case continuations belong to the item."""
    parts = [lines[i]]
    i += 1
    while i < len(lines) and not is_block_start(lines[i]) and lines[i][:1].islower():
        parts.append(lines[i])
        i += 1
    return " ".join(parts).strip(), i


def split_cells(lines):
    """A table cell is a run of lines; wrapped cells end mid-phrase, on a long line,
    or continue on a line that starts in lower case."""
    cells = []
    buf = ""
    prev = ""
    for line in lines:
        cont = buf and (line[:1].islower() or prev.endswith((",", "(", ";", "-", "/", "&", "|")))
        if cont:
            buf += " " + line
        else:
            if buf:
                cells.append(buf)
            buf = line
        prev = line
    if buf:
        cells.append(buf)
    return cells


def take_table(lines, i, cols):
    start = i
    rows = []
    while i < len(lines):
        s = lines[i]
        if not s or is_block_start(s):
            break
        rows.append(s)
        i += 1
    cells = split_cells(rows)
    tail = ""
    if cells and len(cells) % cols:
        extra = len(cells) % cols
        leftover = cells[-extra:]
        if all(len(c) > 60 for c in leftover):  # trailing prose after the table
            cells = cells[:-extra]
            tail = " ".join(leftover)
        else:
            return None, start, ""
    # a table that runs onto the next page repeats its header row; drop repeats
    if len(cells) > cols:
        header, rest, cleaned = cells[:cols], cells[cols:], []
        for k in range(0, len(rest), cols):
            row = rest[k:k + cols]
            if row == header:
                continue
            cleaned += row
        cells = header + cleaned
    if not cells or len(cells) % cols:
        return None, start, ""
    return [cells[k:k + cols] for k in range(0, len(cells), cols)], i, tail


def parse_faq(lines, i):
    pairs, q, ans = [], None, []
    while i < len(lines):
        s = lines[i]
        if not s or is_block_start(s):
            break
        if s.endswith("?") and len(s) < 200:
            if q:
                pairs.append({"q": q, "a": " ".join(ans).strip()})
            q, ans = s, []
            i += 1
            continue
        if q:
            text = []
            while i < len(lines) and not is_block_start(lines[i]) and not (
                lines[i].endswith("?") and len(lines[i]) < 200):
                text.append(lines[i])
                i += 1
            ans.append(" ".join(text).strip())
            continue
        i += 1
    if q:
        pairs.append({"q": q, "a": " ".join(ans).strip()})
    return pairs, i


def parse_instructions(chunk):
    links, alts, notes = [], [], []
    for line in chunk:
        if line.startswith("Links to place:"):
            body = line.split(":", 1)[1]
            for anchor, target in re.findall(r"“([^”]+)”\s*→\s*([^;]+)", body):
                links.append({"anchor": anchor.strip(), "target": target.strip().rstrip(".")})
        elif line.startswith("Image alt text:"):
            body = line.split(":", 1)[1]
            alts += [a.strip().rstrip(".") for a in body.split(";") if a.strip()]
        elif line.startswith(("Schema:", "Internal links")):
            notes.append(line)
        elif line.startswith(("Template for", "· timeline", "· timeline")):
            notes.append(line)
    return links, alts, notes


def parse_blocks(lines):
    blocks, i = [], 0
    while i < len(lines):
        s = lines[i]
        if not s:
            i += 1
            continue
        if INSTR_RX.match(s):
            # skip any wrapped continuation of the instruction
            i += 1
            while i < len(lines) and not is_block_start(lines[i]):
                i += 1
            continue
        if s in ("Tier badge", "Tags"):
            i += 1
            # the tag strip follows "Tags"
            if s == "Tags" and i < len(lines) and " · " in lines[i]:
                i += 1
            continue
        if s.startswith("H1:"):
            i += 1
            continue
        if s.startswith("H2 ·"):
            heading = s[4:].strip()
            i += 1
            if heading == "Frequently Asked Questions":
                pairs, i = parse_faq(lines, i)
                if pairs:
                    blocks.append({"type": "faq", "heading": heading, "items": pairs})
                continue
            cols = TABLE_COLS.get(heading)
            if cols is None and COMPARE_RX.match(heading):
                cols = 2
            if lines[i:i + 2] in (["Step", "What happens"], ["Stage", "What happens"]):
                header = lines[i:i + 2]
                numbered = header[0] == "Step"
                i += 2
                rows = [header]
                while i < len(lines) and not is_block_start(lines[i]):
                    if numbered and not re.match(r"^\d+\.\s", lines[i]):
                        break
                    if not numbered and lines[i].rstrip().endswith((".", "!", "?")):
                        break
                    title = lines[i]
                    i += 1
                    desc = []
                    if numbered:
                        while i < len(lines) and not is_block_start(lines[i]) and not re.match(r"^\d+\.\s", lines[i]):
                            desc.append(lines[i])
                            i += 1
                    elif i < len(lines) and not is_block_start(lines[i]):
                        desc.append(lines[i])
                        i += 1
                    rows.append([title, " ".join(desc).strip()])
                if len(rows) > 1:
                    blocks.append({"type": "table", "heading": heading, "cols": 2, "rows": rows})
                continue
            if cols:
                table, ni, tail = take_table(lines, i, cols)
                if table:
                    blocks.append({"type": "table", "heading": heading, "cols": cols, "rows": table})
                    if tail:
                        blocks.append({"type": "p", "text": tail})
                    i = ni
                    continue
            blocks.append({"type": "h2", "text": heading})
            continue
        if s.startswith("H3 ·"):
            blocks.append({"type": "h3", "text": s[4:].strip()})
            i += 1
            continue
        if s == "Closing call to action":
            text = []
            i += 1
            while i < len(lines) and not is_block_start(lines[i]):
                if lines[i]:
                    text.append(lines[i])
                i += 1
            blocks.append({"type": "cta", "text": " ".join(text).strip()})
            continue
        if s.startswith("• "):
            items = []
            while i < len(lines) and lines[i].startswith("• "):
                item, i = join_item(lines, i)
                if i < len(lines) and lines[i] in ("Budget-friendly.", "Premium.", "Elite."):
                    item += " " + lines[i]
                    i += 1
                items.append(item[2:].strip() if item.startswith("• ") else item)
            blocks.append({"type": "ul", "items": items})
            continue
        if re.match(r"^\d+\.\s", s):
            items = []
            while i < len(lines) and re.match(r"^\d+\.\s", lines[i]):
                item, i = join_item(lines, i)
                if re.search(r"\d+\.$", item) and i < len(lines) and not is_block_start(lines[i]):
                    item += " " + lines[i]
                    i += 1
                parts = [p.strip() for p in re.split(r"(?=\b\d+\.(?=\s|$))", item) if p.strip()]
                for part in parts:
                    items.append(re.sub(r"^\d+\.\s*", "", part))
            blocks.append({"type": "ol", "items": items})
            continue
        if s.startswith(("Template for real", "· timeline")):
            i += 1
            while i < len(lines) and (lines[i].startswith("·") or lines[i].startswith("Template")):
                i += 1
            continue
        if s.startswith("SOURCING SCENARIO ·"):
            blocks.append({"type": "caption", "text": s})
            i += 1
            continue
        text, i = join_text(lines, i)
        if not text:
            i += 1
            continue
        # inline bullet / dot-separated lists
        # inline bullet lists that were flattened onto one PDF line
        if text.count("• ") >= 2:
            idx = text.find("• ")
            intro = text[:idx].strip()
            items = [x.strip() for x in text[idx:].split("• ") if x.strip()]
            if intro:
                blocks.append({"type": "p", "text": intro})
            blocks.append({"type": "ul", "items": items})
            continue
        if text.startswith("• ") and " • " in text:
            blocks.append({"type": "ul", "items": [x.strip("• ").strip() for x in text.split(" • ")]})
            continue
        if text.count(" · ") >= 2 and "." not in text:
            blocks.append({"type": "ul", "items": [x.strip() for x in text.split(" · ")]})
            continue
        if re.match(r"^1\.\s", text) and len(re.findall(r"\d+\.\s", text)) >= 3:
            parts = [p.strip() for p in re.split(r"(?=\b\d+\.(?=\s|$))", text) if p.strip()]
            blocks.append({"type": "ol", "items": [re.sub(r"^\d+\.\s*", "", p) for p in parts]})
            continue
        blocks.append({"type": "p", "text": text})
    return blocks


def clean_content(lines):
    """Drop layout artefacts that sit between the metadata and the real copy."""
    for k, line in enumerate(lines[:16]):
        if line.startswith("H1:"):
            lines = lines[k + 1:]
            break
    out, drop_next = [], False
    for line in lines:
        if drop_next:
            drop_next = False
            continue
        if line in ("Tier badge", "Tags"):
            drop_next = line == "Tags"
            continue
        if line.startswith("H1:"):
            continue
        out.append(line)
    return out


def main():
    raw = open(SRC, encoding="utf-8").read().splitlines()
    lines = [l.strip() for l in raw if l.strip() and not NOISE.match(l.strip())]
    starts = [i for i, l in enumerate(lines) if re.match(r"^(PAGE \d+ ·|BLOG POST \d+ ·)", l)]
    pages = []
    for idx, start in enumerate(starts):
        end = starts[idx + 1] if idx + 1 < len(starts) else len(lines)
        chunk = lines[start:end]
        m = re.match(r"^(PAGE|BLOG POST)\s+(\d+)\s+·\s+(.+)$", chunk[0])
        kind, num, status = m.group(1), int(m.group(2)), m.group(3).strip()
        meta, content_start = parse_meta(chunk)
        if not meta:
            print("SKIP (no meta):", chunk[0])
            continue
        content = clean_content(chunk[content_start:])
        links, alts, notes = parse_instructions(chunk)
        blocks = parse_blocks(content)
        pages.append({
            "kind": "blog" if kind == "BLOG POST" else "page",
            "number": num,
            "status": status,
            "title": " ".join(chunk[1:chunk.index("Status")]).strip(),
            "url": meta["url"],
            "seoTitle": meta["title"],
            "metaDescription": meta["meta"],
            "h1": meta["h1"],
            "keyword": meta["keyword"],
            "links": links,
            "alts": alts,
            "notes": notes,
            "blocks": blocks,
        })
    json.dump(pages, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("pages:", len(pages))
    for p in pages:
        types = {}
        for b in p["blocks"]:
            types[b["type"]] = types.get(b["type"], 0) + 1
        print(p["kind"], p["number"], p["url"], types, "links", len(p["links"]), "alts", len(p["alts"]))
    # sanity: tables only
    for p in pages:
        for b in p["blocks"]:
            if b["type"] == "table":
                print("  TABLE", p["url"], "|", b["heading"], "rows", len(b["rows"]), "cols", b["cols"],
                      "|", b["rows"][0])


if __name__ == "__main__":
    main()
