with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "r", encoding="utf-8") as f:
    content = f.read()

# Current state: button is at line 60, inside products-marquee
# The structure is:
# 58:    <div class="products-marquee" aria-hidden="true">
# 59:      <div class="products-marquee-track" id="productsMarqueeTrack"></div>
# 60:     <a href="products.html" class="btn btn-primary products-cta products-cta-mobile">View full catalogue &rarr;</a>
# 61:    </div>
# 62:     
# 63:    
# 64:   </div>

# We need to move line 60 to after line 61 (after the marquee closes)

# Find the marquee div
marquee_start = content.find('<div class="products-marquee" aria-hidden="true">')
if marquee_start >= 0:
    # Find the closing </div> of marquee
    marquee_end = content.find('</div>', marquee_start)
    # Find the button inside
    btn_start = content.find('<a href="products.html" class="btn btn-primary products-cta products-cta-mobile">', marquee_start, marquee_end)
    if btn_start >= 0:
        btn_end = content.find('</a>', btn_start) + 4
        button_html = content[btn_start:btn_end]
        
        # Remove from inside
        content = content[:btn_start] + content[btn_end:]
        
        # Insert after marquee closing div
        insert_pos = marquee_end + 6
        content = content[:insert_pos] + '\n    ' + button_html + content[insert_pos:]
        
        with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "w", encoding="utf-8") as f:
            f.write(content)
        print("Fixed - button moved outside marquee")
    else:
        print("Button not found inside marquee")
else:
    print("Marquee not found")