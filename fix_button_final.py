with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "r", encoding="utf-8") as f:
    content = f.read()

# The button is now misplaced - between sections
# Find it
btn_start = content.find('<a href="products.html" class="btn btn-primary products-cta products-cta-mobile">')
if btn_start >= 0:
    btn_end = content.find('</a>', btn_start) + 4
    button_html = content[btn_start:btn_end]
    
    # Remove it
    content = content[:btn_start] + content[btn_end:]
    
    # Find the correct position: after marquee closing </div> but before container closing </div>
    # Structure should be:
    #   <div class="products-marquee">...</div>
    #   [BUTTON HERE]
    # </div>  <- container
    # </section>
    
    marquee_start = content.find('<div class="products-marquee" aria-hidden="true">')
    track_start = content.find('<div class="products-marquee-track"', marquee_start)
    track_end = content.find('</div>', track_start)
    marquee_end = content.find('</div>', track_end + 6)
    
    # Insert after marquee closing div
    insert_pos = marquee_end + 6
    content = content[:insert_pos] + '\n    ' + button_html + content[insert_pos:]
    
    with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "w", encoding="utf-8") as f:
        f.write(content)
    print("Fixed - button moved to correct position")
else:
    print("Button not found")