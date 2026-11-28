with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "r", encoding="utf-8") as f:
    content = f.read()

# Find the marquee div
marquee_start = content.find('<div class="products-marquee" aria-hidden="true">')
print(f"Marquee start: {marquee_start}")

if marquee_start >= 0:
    # Find the closing </div> of marquee - there might be nested divs
    # The marquee has: <div class="products-marquee"> <div class="products-marquee-track"> </div> [button] </div>
    # So we need to find the </div> that closes products-marquee
    track_start = content.find('<div class="products-marquee-track"', marquee_start)
    track_end = content.find('</div>', track_start)
    print(f"Track end: {track_end}")
    
    # The marquee closing div should be after track_end
    marquee_end = content.find('</div>', track_end + 6)
    print(f"Marquee end: {marquee_end}")
    
    # Find button between track_end and marquee_end
    btn_start = content.find('<a href="products.html"', track_end, marquee_end)
    print(f"Button start: {btn_start}")
    
    if btn_start >= 0:
        btn_end = content.find('</a>', btn_start) + 4
        print(f"Button end: {btn_end}")
        button_html = content[btn_start:btn_end]
        print(f"Button: {button_html}")
        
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