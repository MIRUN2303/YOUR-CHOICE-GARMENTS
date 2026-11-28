with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "r", encoding="utf-8") as f:
    content = f.read()

# Find the exact current state
idx = content.find('products-cta-mobile')
if idx >= 0:
    print("Current context:")
    print(repr(content[idx-150:idx+150]))
    
    # The button is currently inside products-marquee, we need to move it outside
    # Find the products-marquee opening
    marquee_start = content.rfind('<div class="products-marquee"', 0, idx)
    marquee_end = content.find('</div>', idx)
    # Find the next </div> which closes the container
    container_end = content.find('</div>', marquee_end + 6)
    
    # Extract the button
    btn_start = content.find('<a href="products.html" class="btn btn-primary products-cta products-cta-mobile">', idx)
    btn_end = content.find('</a>', btn_start) + 4
    
    button_html = content[btn_start:btn_end]
    
    # Remove button from inside marquee
    content = content[:btn_start] + content[btn_end:]
    
    # Insert after marquee closing div
    insert_pos = marquee_end + 6  # after </div>
    content = content[:insert_pos] + '\n    ' + button_html + content[insert_pos:]
    
    with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "w", encoding="utf-8") as f:
        f.write(content)
    print("Moved button outside marquee")
else:
    print("Button not found")