with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "r", encoding="utf-8") as f:
    content = f.read()

# Find the exact section
idx = content.find("PRODUCTS SHOWCASE")
if idx >= 0:
    # Get from that point to the end of the section
    section_end = content.find("<!-- MANUFACTURING -->", idx)
    if section_end >= 0:
        old_section = content[idx:section_end]
        print("OLD SECTION:")
        print(repr(old_section))
        
        # Build new section - use the exact indentation from the file
        new_section = old_section.replace(
            '''     <div><p class="eyebrow">What we manufacture</p><h2>A complete knitwear range,<br> built for your business.</h2><p>Every image below is a product from our catalogue. Specifications, MOQ and pricing are confirmed against your requirement.</p></div>
   </div>
   <div class="products-marquee" aria-hidden="true">''',
            '''     <div><p class="eyebrow">What we manufacture</p><h2>A complete knitwear range,<br> built for your business.</h2><p>Every image below is a product from our catalogue. Specifications, MOQ and pricing are confirmed against your requirement.</p></div>
      <a href="products.html" class="btn btn-primary products-cta">View full catalogue &rarr;</a>
   </div>
   <div class="products-marquee" aria-hidden="true">'''
        )
        
        if new_section != old_section:
            content = content[:idx] + new_section + content[section_end:]
            with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "w", encoding="utf-8") as f:
                f.write(content)
            print("Replaced successfully")
        else:
            print("Replacement didn't change anything")
    else:
        print("Could not find section end")
else:
    print("Could not find PRODUCTS SHOWCASE")