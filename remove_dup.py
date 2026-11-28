with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "r", encoding="utf-8") as f:
    content = f.read()

# Remove the second occurrence (after the marquee)
btn = '<a href="products.html" class="btn btn-primary products-cta">View full catalogue &rarr;</a>'
first = content.find(btn)
second = content.find(btn, first + 1)

if second >= 0:
    # Remove the button and any trailing whitespace/newline
    content = content[:second] + content[second + len(btn):]
    # Also remove the extra blank line if present
    content = content.replace("\n  </div>\n</section>", "\n  </div>\n</section>")
    with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "w", encoding="utf-8") as f:
        f.write(content)
    print("Removed second occurrence")
else:
    print("Second occurrence not found")

# Verify
with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "r", encoding="utf-8") as f:
    content = f.read()
positions = []
start = 0
while True:
    idx = content.find('View full catalogue', start)
    if idx == -1:
        break
    positions.append(idx)
    start = idx + 1
print(f"Now found at positions: {positions}")