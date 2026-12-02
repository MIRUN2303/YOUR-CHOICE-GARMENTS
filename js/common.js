function navLink(href,label){
  const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  const active = page===href ? ' class="active"' : '';
  return `<a href="${href}"${active}>${label}</a>`;
}
function headerHTML(){
 return `<div class="topbar"><div class="container">
   <span>Tiruppur, Tamil Nadu · Garment Manufacturing & Wholesale</span>
   <span><a href="tel:${window.YCG.phone}">${window.YCG.phoneDisplay}</a><span class="dot">·</span><a href="tel:${window.YCG.phoneSecondary}">${window.YCG.phoneSecondaryDisplay}</a><span class="dot">·</span><a href="${waLink('Hello Your Choice Garments, I would like to enquire.')}" target="_blank" rel="noopener">WhatsApp</a><span class="dot">·</span><a href="${window.YCG.indiamart}" target="_blank" rel="noopener">IndiaMART</a></span>
 </div></div>
 <header class="site"><div class="container nav">
  <a class="logo" href="index.html" aria-label="Your Choice Garments home">
    <img src="assets/brand/your-choice-garments-logo-transparent.png" alt="Your Choice Garments logo">
    <span class="logo-txt"><strong>Your Choice Garments</strong><span>Tiruppur · Since 2017</span></span>
  </a>
  <nav class="navlinks" aria-label="Primary">
    ${navLink('index.html','Home')}
    ${navLink('about.html','About')}
    <div class="dropdown"><a href="products.html">Products <span class="caret" aria-hidden="true">▾</span></a>
      <div class="dropdown-menu">
        <a class="dd-all" href="products.html">All products</a>
        <a href="tshirts.html">T-Shirts</a>
        <a href="round-neck-t-shirts.html">Round Neck T-Shirts</a>
        <a href="oversized-t-shirts.html">Oversized T-Shirts</a>
        <a href="polo-t-shirts.html">Polo T-Shirts</a>
        <a href="polyester-sports-t-shirts.html">Polyester Sports T-Shirts</a>
        <a href="full-sleeve-t-shirts.html">Full Sleeve T-Shirts</a>
        <a href="boys-cotton-t-shirts.html">Boys Cotton T-Shirts</a>
        <a href="winter-wear.html">Winter Wear</a>
        <a href="hoodies.html">Hoodies</a>
        <a href="sweatshirts.html">Sweatshirts</a>
      </div>
    </div>
    <div class="dropdown"><a href="wholesale.html">Wholesale <span class="caret" aria-hidden="true">▾</span></a>
      <div class="dropdown-menu">
        <a class="dd-all" href="wholesale.html">Wholesale overview</a>
        <a href="enquiry.html#sample">Request a Sample</a>
      </div>
    </div>
    <div class="dropdown"><a href="customisation.html">Customisation <span class="caret" aria-hidden="true">▾</span></a>
      <div class="dropdown-menu">
        <a href="customisation.html">Customisation</a>
        <a href="custom-printed-t-shirts.html">Custom Printed T-Shirts</a>
        <a href="private-label.html">Private Label</a>
      </div>
    </div>
    ${navLink('manufacturing.html','Manufacturing')}
    ${navLink('portfolio.html','Portfolio')}
    ${navLink('blog.html','Blog')}
    ${navLink('hac.html','HAC')}
    ${navLink('contact.html','Contact')}
    <a class="btn btn-primary btn-sm" href="enquiry.html">Enquire Now</a>
  </nav>
  <button class="hamburger" id="menuBtn" aria-label="Open menu" aria-expanded="false">☰</button>
 </div></header>
 <div class="mobile-menu" id="mobileMenu">
   <button class="close" id="closeMenu" aria-label="Close menu">✕</button>
   <nav class="mobile-links" aria-label="Mobile">
     <a href="index.html">Home</a>
     <a href="about.html">About</a>
     <button type="button" class="mobile-sub" data-sub="products">Products <span aria-hidden="true">›</span></button>
     <button type="button" class="mobile-sub" data-sub="wholesale">Wholesale <span aria-hidden="true">›</span></button>
     <button type="button" class="mobile-sub" data-sub="customisation">Customisation <span aria-hidden="true">›</span></button>
     <a href="manufacturing.html">Manufacturing</a>
     <a href="portfolio.html">Portfolio</a>
     <a href="blog.html">Blog</a>
     <a href="hac.html">HAC</a>
     <a href="contact.html">Contact</a>
   </nav>
   <a class="btn btn-primary" href="enquiry.html">Enquire Now</a>
   <div class="mobile-quick">
     <a href="tel:${window.YCG.phone}" class="mq"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg><small>Call</small></a>
     <a href="${waLink('Hello Your Choice Garments, I would like to enquire.')}" target="_blank" rel="noopener" class="mq mq-wa"><img src="assets/whatsapp.png" alt=""><small>WhatsApp</small></a>
     <a href="${window.YCG.indiamart}" target="_blank" rel="noopener" class="mq"><img src="assets/brands/indiamart-square.svg" alt="IndiaMART"><small>IndiaMART</small></a>
     <a href="${window.YCG.trustseal}" target="_blank" rel="noopener" class="mq trust-link" data-mobile-img="assets/brand/indiamart-trustseal.jpg"><img src="assets/brands/indiamart-square.svg" alt="IndiaMART"><small>TrustSeal</small></a>
   </div>
  </div>
  <div class="mnav-pop" id="mnavPop" role="dialog" aria-modal="true" aria-label="Submenu" hidden>
   <div class="mnav-backdrop" data-mnav-close></div>
   <div class="mnav-sheet">
    <button type="button" class="mnav-x" data-mnav-close aria-label="Close">✕</button>
    <p class="mnav-title"></p>
    <div class="mnav-list"></div>
   </div>
  </div>`;
}
function footerHTML(){
  const isHac = /hac\.html/i.test(location.pathname);
  const email = isHac ? window.YCG.hacEmail : window.YCG.email;
  const addr = isHac ? window.YCG.hacAddress : window.YCG.address;
 return `<footer><div class="container">
  <div class="footer-grid">
   <div class="brand">
     <img src="assets/brand/your-choice-garments-logo-transparent.png" alt="Your Choice Garments logo">
     <p>Tiruppur-based garment manufacturer and wholesale supplier. Blank, bulk, custom and private-label apparel for brands, retailers and businesses.</p>
   </div>
   <div><h4>Company</h4>
     <a href="about.html">About Us</a><br><a href="manufacturing.html">Manufacturing</a><br><a href="wholesale.html">Wholesale</a><br><a href="enquiry.html#sample">Request a Sample</a><br><a href="enquiry.html">Wholesale Enquiry</a><br><a href="portfolio.html">Portfolio</a><br><a href="blog.html">Blog</a><br><a href="contact.html">Contact</a>
   </div>
   <div><h4>Products</h4>
     <a href="round-neck-t-shirts.html">Round Neck T-Shirts</a><br><a href="oversized-t-shirts.html">Oversized T-Shirts</a><br><a href="polo-t-shirts.html">Polo T-Shirts</a><br><a href="polyester-sports-t-shirts.html">Polyester Sports T-Shirts</a><br><a href="full-sleeve-t-shirts.html">Full Sleeve T-Shirts</a><br><a href="boys-cotton-t-shirts.html">Boys Cotton T-Shirts</a><br><a href="hoodies.html">Hoodies</a><br><a href="sweatshirts.html">Sweatshirts</a>
   </div>
   <div><h4>Contact</h4>
     <div class="f-contact">
       <div class="f-item">
         <span class="f-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
         <div class="f-item-body"><a href="tel:${window.YCG.phone}">${window.YCG.phoneDisplay}</a><a href="tel:${window.YCG.phoneSecondary}">${window.YCG.phoneSecondaryDisplay}</a></div>
       </div>
       <div class="f-item">
         <span class="f-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span>
         <a href="mailto:${email}">${email}</a>
       </div>
       <div class="f-item">
         <span class="f-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
         <span class="f-item-text">${addr}</span>
       </div>
     </div>
     <a href="wholesale-t-shirts-tamil-nadu.html">Wholesale across Tamil Nadu</a><br>
     <a href="${window.YCG.indiamart}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px"><img src="assets/brands/indiamart.svg" alt="IndiaMART" style="height:14px;width:auto"> Profile ↗</a><br>
     <a class="trust-link" href="${window.YCG.trustseal}" target="_blank" rel="noopener" data-mobile-img="assets/brand/indiamart-trustseal.jpg">IndiaMART TrustSeal ↗</a><br>
     <a href="${window.YCG.instagram}" target="_blank" rel="noopener">HAC Instagram ↗</a>
   </div>
  </div>
  <div class="footer-bottom"><span>© ${new Date().getFullYear()} Your Choice Garments. All rights reserved.</span><span>Manufacturing partner for quality knitwear · Tiruppur, India</span></div>
 </div></footer>
 <a class="wa-fab" href="${waLink('Hello Your Choice Garments, I would like to enquire about wholesale garments.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><img src="assets/whatsapp.png" alt=""></a>
 <div class="sticky-bar"><a class="btn btn-wa" href="${waLink('Hello Your Choice Garments, I would like to enquire about wholesale garments.')}" target="_blank" rel="noopener">WhatsApp Enquiry</a><a class="btn btn-primary" href="enquiry.html">Enquire Now</a></div>`;
}
document.addEventListener('DOMContentLoaded',()=>{
  const h=document.getElementById('site-header'); if(h) h.innerHTML=headerHTML();
  // Highlight current page in both navs, and its dropdown parent in the header
  const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  document.querySelectorAll('.navlinks a,.mobile-menu a').forEach(a=>{
    if((a.getAttribute('href')||'').toLowerCase()===page) a.classList.add('active');
  });
  document.querySelectorAll('.navlinks .dropdown').forEach(d=>{
    if(d.querySelector('.dropdown-menu a.active')) d.querySelector(':scope>a').classList.add('active');
  });
  document.querySelectorAll('.mobile-sub').forEach(b=>{
    const dd=[...document.querySelectorAll('.navlinks .dropdown')].find(x=>x.querySelector(':scope>a').textContent.trim().toLowerCase().startsWith(b.dataset.sub));
    if(dd&&dd.querySelector('.dropdown-menu a.active')) b.classList.add('active');
  });
  // Back button on every page except home: fixed circular arrow, no layout shift
  if(h && !/(^\/$|\/index\.html$)/.test(location.pathname)){
    h.insertAdjacentHTML('afterend','<button class="back-fab" id="backBtn" type="button" aria-label="Go back to previous page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>');
    const bb=document.getElementById('backBtn');
    if(bb) bb.addEventListener('click',()=>{ if(history.length>1) history.back(); else location.href='index.html'; });
  }
  const f=document.getElementById('site-footer'); if(f) f.innerHTML=footerHTML();
  // Label table cells so wide tables stack as readable cards on mobile
  document.querySelectorAll('.content-table').forEach(t=>{
    const heads=[...t.querySelectorAll('thead tr:first-child th')].map(th=>th.textContent.trim());
    if(!heads.length) return;
    t.querySelectorAll('tbody tr').forEach(row=>{
      [...row.children].forEach((cell,i)=>{
        if(cell.tagName==='TD'&&heads[i]) cell.setAttribute('data-label',heads[i]);
      });
    });
  });
  const mb=document.getElementById('menuBtn'), mm=document.getElementById('mobileMenu'), cm=document.getElementById('closeMenu');
  if(mb&&mm){ mb.addEventListener('click',()=>{mm.classList.add('open');mb.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';});
    if(cm) cm.addEventListener('click',()=>{mm.classList.remove('open');mb.setAttribute('aria-expanded','false');document.body.style.overflow='';});
  }
  // Mobile submenu popup: clones the desktop dropdown so both stay in sync
  const pop=document.getElementById('mnavPop');
  if(pop&&mm){
    const list=pop.querySelector('.mnav-list'), title=pop.querySelector('.mnav-title');
    const openPop=(key,label)=>{
      const src=[...document.querySelectorAll('.navlinks .dropdown')].find(d=>d.querySelector('a').textContent.trim().toLowerCase().startsWith(key));
      if(!src) return;
      list.innerHTML=src.querySelector('.dropdown-menu').innerHTML;
      title.textContent=label;
      pop.hidden=false; pop.classList.add('open');
      document.body.style.overflow='hidden';
      pop.querySelector('.mnav-x').focus();
    };
    const closePop=()=>{
      pop.classList.remove('open'); pop.hidden=true;
      document.body.style.overflow=mm.classList.contains('open')?'hidden':'';
      const btn=[...document.querySelectorAll('.mobile-sub')].find(b=>b.dataset.sub===pop.dataset.sub);
      if(btn) btn.focus();
    };
    document.querySelectorAll('.mobile-sub').forEach(b=>{
      b.addEventListener('click',()=>{ pop.dataset.sub=b.dataset.sub; openPop(b.dataset.sub,b.textContent.replace('›','').trim()); });
    });
    pop.addEventListener('click',e=>{ if(e.target.closest('[data-mnav-close]')||e.target.classList.contains('mnav-backdrop')) closePop(); });
    pop.addEventListener('keydown',e=>{ if(e.key==='Escape') closePop(); });
  }
  // repeat marquee content until it comfortably overfills the viewport so the loop never shows a gap
  const fillMarquees=()=>{
    document.querySelectorAll('.marquee,.hac-track').forEach(t=>{
      const base=t.innerHTML; let guard=0;
      while(t.scrollWidth<innerWidth*2&&guard++<4) t.innerHTML+=base;
    });
  };
  fillMarquees();
  window.addEventListener('load',fillMarquees);
});

// TrustSeal links: mobile opens a certificate popup, desktop follows the link
let trustLastFocus=null;
function closeTrustModal(){
  const m=document.getElementById('trustModal');
  if(!m||!m.classList.contains('open')) return;
  m.classList.remove('open');
  document.body.style.overflow='';
  if(trustLastFocus) trustLastFocus.focus();
}
function openTrustModal(src,trigger){
  let m=document.getElementById('trustModal');
  if(!m){
    m=document.createElement('div');
    m.id='trustModal';
    m.className='trust-modal';
    m.setAttribute('role','dialog');
    m.setAttribute('aria-modal','true');
    m.setAttribute('aria-label','IndiaMART TrustSeal certificate');
    m.innerHTML='<div class="trust-modal-backdrop"></div><div class="trust-modal-card"><button type="button" class="trust-modal-close" aria-label="Close certificate">&times;</button><img alt="IndiaMART TrustSeal certificate"></div>';
    document.body.appendChild(m);
    m.addEventListener('click',e=>{
      if(e.target===m||e.target.classList.contains('trust-modal-backdrop')||e.target.closest('.trust-modal-close')) closeTrustModal();
    });
    m.addEventListener('keydown',e=>{
      if(e.key==='Tab'){e.preventDefault();m.querySelector('.trust-modal-close').focus();}
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape') closeTrustModal();});
  }
  trustLastFocus=trigger||document.activeElement;
  m.querySelector('img').src=src;
  m.classList.add('open');
  document.body.style.overflow='hidden';
  m.querySelector('.trust-modal-close').focus();
}
document.addEventListener('click',e=>{
  const link=e.target.closest&&e.target.closest('.trust-link');
  if(!link||innerWidth>768) return;
  const img=link.getAttribute('data-mobile-img');
  if(!img) return;
  e.preventDefault();
  const mm=document.getElementById('mobileMenu');
  if(mm&&mm.classList.contains('open')){
    mm.classList.remove('open');
    const mb=document.getElementById('menuBtn');
    if(mb) mb.setAttribute('aria-expanded','false');
  }
  openTrustModal(img,link);
});
