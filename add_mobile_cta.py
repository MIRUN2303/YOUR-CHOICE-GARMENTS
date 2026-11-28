with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "r", encoding="utf-8") as f:
    content = f.read()

# Find the exact section after the marquee - matching actual whitespace
old = """    <div class="products-marquee" aria-hidden="true">
      <div class="products-marquee-track" id="productsMarqueeTrack"></div>
    </div>
   
   </div>
</section>"""

# But the actual content has \n\n  </div> - let's just find and insert after the marquee div
# More robust: find the </div>\n\n  </div>\n</section> pattern after products-marquee
idx = content.find('products-marquee-track" id="productsMarqueeTrack"></div>')
if idx >= 0:
    # Find the closing </section> after this
    section_end = content.find('</section>', idx)
    # Find the </div> that closes container (the one before </section>)
    # Actually let's just insert the button before the last </div> before </section>
    insert_pos = content.rfind('</div>', idx, section_end)
    # Check there's another </div> before that (the container close)
    insert_pos2 = content.rfind('</div>', idx, insert_pos)
    
    # Insert after the first </div> (which closes products-marquee)
    first_div_end = content.find('</div>', idx)
    # Actually we want after the products-marquee closing div, before the blank line
    # The structure is:
    #    </div>  <- closes products-marquee
    #    
    #  </div>    <- closes container
    # </section>
    
    # Let's insert after the first </div> (products-marquee close)
    button_html = '\n    <a href="products.html" class="btn btn-primary products-cta products-cta-mobile">View full catalogue &rarr;</a>'
    content = content[:first_div_end + 6] + button_html + content[first_div_end + 6:]
    
    with open(r"D:/web practice/YOUR CHOICE GARMENTS/index.html", "w", encoding="utf-8") as f:
        f.write(content)
    print("Added mobile CTA button via position")
else:
    print("Marker not found")