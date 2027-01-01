// Current page as a slug: /about, /about.html and / all compare as "about"/"index".
function pageSlug(){
  return (location.pathname.split('/').pop()||'').replace(/\.html$/i,'').toLowerCase()||'index';
}
function navLink(href,label){
  const active = pageSlug()===(href==='/'?'index':href.split('/').pop().replace(/\.html$/i,'').toLowerCase()) ? ' class="active"' : '';
  return `<a href="${href}"${active}>${label}</a>`;
}
// Header/footer markup uses root-relative paths so pages in /blog/ resolve them correctly too.
function rootPaths(html){
  return html.replace(/\b(href|src|data-mobile-img)="(?!https?:|tel:|mailto:|#|\/)([^"]*)"/g, '$1="/$2"');
}
function headerHTML(){
 return rootPaths(`<div class="topbar"><div class="container">
   <span>Tiruppur, Tamil Nadu · Garment Manufacturing & Wholesale</span>
   <span><a href="tel:${window.YCG.phone}">${window.YCG.phoneDisplay}</a><span class="dot">·</span><a href="tel:${window.YCG.phoneSecondary}">${window.YCG.phoneSecondaryDisplay}</a><span class="dot">·</span><a href="${waLink('Hello Your Choice Garments, I would like to enquire.')}" target="_blank" rel="noopener">WhatsApp</a><span class="dot">·</span><a class="im-chip" href="${window.YCG.indiamart}" target="_blank" rel="noopener"><img src="assets/brands/indiamart.png" alt="">IndiaMART TrustSeal</a></span>
 </div></div>
 <header class="site"><div class="container nav">
  <a class="logo" href="/" aria-label="Your Choice Garments home">
    <img src="assets/brand/your-choice-garments-logo-transparent.png" alt="Your Choice Garments logo">
    <span class="logo-txt"><strong>Your Choice Garments</strong><span>Tiruppur · Since 2016</span></span>
  </a>
  <nav class="navlinks" aria-label="Primary">
    ${navLink('/','Home')}
    ${navLink('about','About')}
    <div class="dropdown"><a href="products">Products <span class="caret" aria-hidden="true">▾</span></a>
      <div class="dropdown-menu">
        <a class="dd-all" href="products">All products</a>
        <a href="mens-wear-manufacturer">Men's Wear Manufacturing</a>
        <a href="tshirts">T-Shirts</a>
        <a href="round-neck-t-shirts">Round Neck T-Shirts</a>
        <a href="oversized-t-shirts">Oversized T-Shirts</a>
        <a href="polo-t-shirts">Polo T-Shirts</a>
        <a href="polyester-sports-t-shirts">Polyester Sports T-Shirts</a>
        <a href="full-sleeve-t-shirts">Full Sleeve T-Shirts</a>
        <a href="boys-cotton-t-shirts">Boys Cotton T-Shirts</a>
        <a href="winter-wear">Winter Wear</a>
        <a href="hoodies">Hoodies</a>
        <a href="sweatshirts">Sweatshirts</a>
      </div>
    </div>
    <div class="dropdown"><a href="wholesale">Wholesale <span class="caret" aria-hidden="true">▾</span></a>
      <div class="dropdown-menu">
        <a class="dd-all" href="wholesale">Wholesale overview</a>
        <a href="enquiry#sample">Request a Sample</a>
      </div>
    </div>
    <div class="dropdown"><a href="customisation">Customisation <span class="caret" aria-hidden="true">▾</span></a>
      <div class="dropdown-menu">
        <a href="customisation">Customisation</a>
        <a href="custom-printed-t-shirts">Custom Printed T-Shirts</a>
        <a href="private-label">Private Label</a>
      </div>
    </div>
    ${navLink('manufacturing','Manufacturing')}
    ${navLink('portfolio','Portfolio')}
    ${navLink('blog','Blog')}
    ${navLink('hac','HAC')}
    ${navLink('contact','Contact')}
    <a class="btn btn-primary btn-sm" href="enquiry">Enquire Now</a>
  </nav>
  <button class="hamburger" id="menuBtn" aria-label="Open menu" aria-expanded="false">☰</button>
 </div></header>
 <div class="mobile-menu" id="mobileMenu">
   <button class="close" id="closeMenu" aria-label="Close menu">✕</button>
   <nav class="mobile-links" aria-label="Mobile">
     <a href="/">Home</a>
     <a href="about">About</a>
     <button type="button" class="mobile-sub" data-sub="products">Products <span aria-hidden="true">›</span></button>
     <button type="button" class="mobile-sub" data-sub="wholesale">Wholesale <span aria-hidden="true">›</span></button>
     <button type="button" class="mobile-sub" data-sub="customisation">Customisation <span aria-hidden="true">›</span></button>
     <a href="manufacturing">Manufacturing</a>
     <a href="portfolio">Portfolio</a>
     <a href="blog">Blog</a>
     <a href="hac">HAC</a>
     <a href="contact">Contact</a>
   </nav>
   <a class="btn btn-primary" href="enquiry">Enquire Now</a>
   <div class="mobile-quick">
     <a href="tel:${window.YCG.phone}" class="mq"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg><small>Call</small></a>
     <a href="${waLink('Hello Your Choice Garments, I would like to enquire.')}" target="_blank" rel="noopener" class="mq mq-wa"><img src="assets/whatsapp.png" alt=""><small>WhatsApp</small></a>
     <a href="${window.YCG.indiamart}" target="_blank" rel="noopener" class="mq"><img src="assets/brands/indiamart.png" alt="IndiaMART"><small>IndiaMART</small></a>
     <a href="${window.YCG.trustseal}" target="_blank" rel="noopener" class="mq trust-link" data-mobile-img="assets/brand/indiamart-trustseal.jpg"><img src="assets/brands/indiamart.png" alt="IndiaMART"><small>TrustSeal</small></a>
   </div>
  </div>
  <div class="mnav-pop" id="mnavPop" role="dialog" aria-modal="true" aria-label="Submenu" hidden>
   <div class="mnav-backdrop" data-mnav-close></div>
   <div class="mnav-sheet">
    <button type="button" class="mnav-x" data-mnav-close aria-label="Close">✕</button>
    <p class="mnav-title"></p>
    <div class="mnav-list"></div>
   </div>
  </div>`);
}
function footerHTML(){
  const isHac = /\/hac(\.html)?$/i.test(location.pathname);
  const email = isHac ? window.YCG.hacEmail : window.YCG.email;
  const addr = isHac ? window.YCG.hacAddress : window.YCG.address;
 return rootPaths(`<footer><div class="container">
  <div class="footer-grid">
   <div class="brand">
     <img src="assets/brand/your-choice-garments-logo-transparent.png" alt="Your Choice Garments logo">
     <p>Tiruppur-based garment manufacturer and wholesale supplier. Blank, bulk, custom and private-label apparel for brands, retailers and businesses across India.</p>
   </div>
   <div><h4>Company</h4>
     <a href="/">T-Shirt Manufacturer in Tiruppur</a><br><a href="about">About Us</a><br><a href="manufacturing">Manufacturing</a><br><a href="wholesale">Wholesale</a><br><a href="garment-manufacturer-india">Garment Manufacturer in India</a><br><a href="garment-exporter-tiruppur">International Buyers</a><br><a href="clothing-manufacturer-for-startups">For Startups</a><br><a href="enquiry#sample">Request a Sample</a><br><a href="enquiry">Wholesale Enquiry</a><br><a href="portfolio">Portfolio</a><br><a href="blog">Blog</a><br><a href="contact">Contact</a>
   </div>
   <div><h4>Products</h4>
     <a href="assets/catalogue/Your_Choice_Garments_Catalogue_2027.pdf" data-catalog-open>Product Catalogue 2027</a><br><a href="mens-wear-manufacturer">Men's Wear Manufacturing</a><br><a href="round-neck-t-shirts">Round Neck T-Shirts</a><br><a href="oversized-t-shirts">Oversized T-Shirts</a><br><a href="polo-t-shirts">Polo T-Shirts</a><br><a href="polyester-sports-t-shirts">Polyester Sports T-Shirts</a><br><a href="full-sleeve-t-shirts">Full Sleeve T-Shirts</a><br><a href="boys-cotton-t-shirts">Boys Cotton T-Shirts</a><br><a href="hoodies">Hoodies</a><br><a href="sweatshirts">Sweatshirts</a>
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
     <div class="f-social">
       <a href="${window.YCG.instagramYcg}" target="_blank" rel="noopener" aria-label="Your Choice Garments on Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
       <a href="${waLink('Hello Your Choice Garments, I have a quick enquiry about wholesale garments.')}" target="_blank" rel="noopener" aria-label="Chat with Your Choice Garments on WhatsApp"><img src="assets/whatsapp.png" alt="" width="17" height="17"></a>
       <a href="${window.YCG.indiamart}" target="_blank" rel="noopener" aria-label="Your Choice Garments on IndiaMART"><img src="assets/brands/indiamart.png" alt="" width="17" height="17"></a>
     </div>
     <a href="wholesale-t-shirts-tamil-nadu">Tamil Nadu wholesale</a><br>
     <span style="display:block;margin:8px 0 4px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.65">Supply areas</span>
     <a href="wholesale-t-shirts-chennai">Chennai</a> · <a href="wholesale-t-shirts-coimbatore">Coimbatore</a> · <a href="wholesale-t-shirts-salem">Salem</a> · <a href="wholesale-t-shirts-madurai">Madurai</a> · <a href="wholesale-t-shirts-thoothukudi">Thoothukudi</a> · <a href="wholesale-t-shirts-nagercoil">Nagercoil</a><br>
     <a href="${window.YCG.indiamart}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px"><img src="assets/brands/indiamart.png" alt="IndiaMART" style="height:14px;width:auto"> Profile ↗</a><br>
     <a class="trust-link" href="${window.YCG.trustseal}" target="_blank" rel="noopener" data-mobile-img="assets/brand/indiamart-trustseal.jpg">IndiaMART TrustSeal ↗</a><br>
     <a href="${window.YCG.instagram}" target="_blank" rel="noopener">HAC Instagram ↗</a>
   </div>
  </div>
  <div class="footer-bottom"><span>© ${new Date().getFullYear()} Your Choice Garments. All rights reserved. · <button type="button" class="cookie-settings-btn" data-cookie-settings>Cookie settings</button></span><span>Garment manufacturing partner · Tiruppur, India</span></div>
 </div></footer>
 <a class="wa-fab im-fab" href="${window.YCG.indiamart}" target="_blank" rel="noopener" aria-label="Open our IndiaMART profile"><img src="assets/brands/indiamart.png" alt="IndiaMART"></a>
 <a class="wa-fab" data-wa-direct href="${waLink('Hello Your Choice Garments, I have a quick enquiry about wholesale garments.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><img src="assets/whatsapp.png" alt="WhatsApp"></a>
 <div class="sticky-bar"><a class="btn btn-im" href="${window.YCG.indiamart}" target="_blank" rel="noopener"><img src="assets/brands/indiamart.png" alt="IndiaMART" width="18" height="18">IndiaMART</a><a class="btn btn-wa" data-wa-direct href="${waLink('Hello Your Choice Garments, I have a quick enquiry about wholesale garments.')}" target="_blank" rel="noopener"><img src="assets/whatsapp.png" alt="WhatsApp" width="17" height="17">WhatsApp</a><a class="btn btn-primary" href="enquiry">Enquiry</a></div>`);
}
document.addEventListener('DOMContentLoaded',()=>{
  const h=document.getElementById('site-header'); if(h) h.innerHTML=headerHTML();
  // Highlight current page in both navs, and its dropdown parent in the header
  const page=pageSlug();
  document.querySelectorAll('.navlinks a,.mobile-menu a').forEach(a=>{
    const raw=(a.getAttribute('href')||'').toLowerCase();
    const href=raw==='/'?'index':raw.split('/').pop().replace(/\.html$/i,'');
    if(href===page) a.classList.add('active');
  });
  document.querySelectorAll('.navlinks .dropdown').forEach(d=>{
    if(d.querySelector('.dropdown-menu a.active')) d.querySelector(':scope>a').classList.add('active');
  });
  document.querySelectorAll('.mobile-sub').forEach(b=>{
    const dd=[...document.querySelectorAll('.navlinks .dropdown')].find(x=>x.querySelector(':scope>a').textContent.trim().toLowerCase().startsWith(b.dataset.sub));
    if(dd&&dd.querySelector('.dropdown-menu a.active')) b.classList.add('active');
  });
  // Back button on every page except home: fixed circular arrow, no layout shift
  if(h && !/(^\/$|\/index(\.html)?$)/.test(location.pathname)){
    h.insertAdjacentHTML('afterend','<button class="back-fab" id="backBtn" type="button" aria-label="Go back to previous page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>');
    const bb=document.getElementById('backBtn');
    if(bb) bb.addEventListener('click',()=>{ if(history.length>1) history.back(); else location.href='/'; });  }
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
  revealOnScroll();
});

// Subtle scroll reveal. Only below-the-fold blocks are marked, so nothing above
// the fold shifts and nothing stays hidden if this script never runs.
function revealOnScroll(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let els=[...document.querySelectorAll('.section-head,.split,.grid > .card,.family-card,.unit-reel,.cta-band .container > *')]
    .filter(el=>el.getBoundingClientRect().top>innerHeight*0.92);
  if(!els.length) return;
  document.documentElement.classList.add('motion-ready');
  els.forEach(el=>{
    el.setAttribute('data-reveal','');
    const i=[...el.parentElement.children].indexOf(el);
    el.style.transitionDelay=(Math.min(i,5)*55)+'ms';
  });
  let ticking=false;
  function check(){
    ticking=false;
    els=els.filter(el=>{
      if(el.getBoundingClientRect().top>=innerHeight*0.95) return true;
      el.classList.add('is-in');
      return false;
    });
    if(!els.length){
      removeEventListener('scroll',onScroll);
      removeEventListener('resize',onScroll);
    }
  }
  function onScroll(){ if(!ticking){ ticking=true; requestAnimationFrame(check); } }
  addEventListener('scroll',onScroll,{passive:true});
  addEventListener('resize',onScroll);
  check();
}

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

// WhatsApp buttons open the enquiry form first, so a name and number are
// captured before the chat starts. The floating/sticky WhatsApp button is direct.
const ENQ_PRODUCTS={
 'tshirts':'T-Shirts',
 'round-neck-t-shirts':'Round Neck T-Shirts',
 'oversized-t-shirts':'Oversized T-Shirts',
 'polo-t-shirts':'Polo T-Shirts',
 'full-sleeve-t-shirts':'Full Sleeve T-Shirts',
 'custom-printed-t-shirts':'Custom Printed T-Shirts',
 'polyester-sports-t-shirts':'Polyester Sports T-Shirts',
 'boys-cotton-t-shirts':'Boys Cotton T-Shirts',
 'hoodies':'Hoodies',
 'sweatshirts':'Sweatshirts',
 'winter-wear':'Winter Wear',
 'private-label':'Private Label',
 'customisation':'Customisation'
};
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  const a=e.target.closest&&e.target.closest('a[href*="wa.me/"]');
  if(!a) return;
  const page=pageSlug();
  if(a.hasAttribute('data-wa-direct')&&page!=='enquiry') return;
  if(page==='enquiry'){
    // Already on the form: keep the chat link direct, but record the tap.
    if(typeof sendEnquiryToSheet==='function'){
      let text='';
      try{ text=new URL(a.href).searchParams.get('text')||''; }catch(_){}
      sendEnquiryToSheet('WhatsApp click',{message:text||a.href});
    }
    return;
  }
  e.preventDefault();
  const product=ENQ_PRODUCTS[page]||'';
  const from=product||(document.title.split('|')[0]||'').trim();
  const q=new URLSearchParams();
  if(product) q.set('product',product);
  if(from) q.set('from',from);
  location.href='/enquiry'+(q.toString()?'?'+q.toString():'');
});

// Share bar in the hero of every blog post (all use data-deco="hero-blog-post").
(function(){
  const hero=document.querySelector('.page-hero[data-deco="hero-blog-post"]');
  if(!hero||!hero.querySelector('.container')) return;
  const canon=document.querySelector('link[rel="canonical"]');
  // Always share the canonical address, never the address bar (tracking params,
  // preview hosts, apex/http variants).
  const url=canon&&canon.href?canon.href:location.href.split('#')[0];
  const h1=document.querySelector('h1');
  const title=(h1?h1.textContent:document.title).trim();
  const icon={
    wa:'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413',
    fb:'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
    x:'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
    li:'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
    link:'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',
    check:'M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z'
  };
  const svg=p=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';
  const links=[
    ['WhatsApp','https://api.whatsapp.com/send?text='+encodeURIComponent(title+' '+url),icon.wa],
    ['Facebook','https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url),icon.fb],
    ['X','https://twitter.com/intent/tweet?text='+encodeURIComponent(title)+'&url='+encodeURIComponent(url),icon.x],
    ['LinkedIn','https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url),icon.li]
  ];
  const box=document.createElement('div');
  box.className='share';
  box.innerHTML='<span>Share</span>'+links.map(l=>'<a href="'+l[1]+'" target="_blank" rel="noopener" aria-label="Share on '+l[0]+'" title="Share on '+l[0]+'">'+svg(l[2])+'</a>').join('')+'<button type="button" aria-label="Copy link" title="Copy link">'+svg(icon.link)+'</button>';
  hero.querySelector('.container').appendChild(box);
  box.querySelector('button').addEventListener('click',function(){
    const b=this;
    const done=()=>{b.classList.add('is-copied');b.setAttribute('aria-label','Link copied');b.innerHTML=svg(icon.check);};
    if(navigator.clipboard) navigator.clipboard.writeText(url).then(done,()=>window.prompt('Copy this link',url));
    else window.prompt('Copy this link',url);
  });
})();

// Cookie consent: Accept all, Reject all and per-category preferences, wired to Google Consent Mode v2.
// The matching head snippet defaults every category to denied, then applies any saved preference before GTM loads.
(function(){
  const KEY='ycgConsent';
  let banner=null;
  function readPrefs(){
    try{
      const raw=localStorage.getItem(KEY);
      if(raw==='granted') return {analytics:true,ads:true}; // value saved by the first version of the banner
      if(raw==='denied') return {analytics:false,ads:false};
      const p=raw?JSON.parse(raw):null;
      if(p&&typeof p==='object') return {analytics:p.analytics===true,ads:p.ads===true};
    }catch(e){}
    return null;
  }
  function sendConsent(prefs){
    if(typeof gtag!=='function') return;
    gtag('consent','update',{
      analytics_storage:prefs.analytics?'granted':'denied',
      ad_storage:prefs.ads?'granted':'denied',
      ad_user_data:prefs.ads?'granted':'denied',
      ad_personalization:prefs.ads?'granted':'denied'
    });
  }
  function savePrefs(prefs){
    try{ localStorage.setItem(KEY,JSON.stringify(prefs)); }catch(e){}
    sendConsent(prefs);
    close();
  }
  function bannerHTML(){
    return '<div class="cookie-banner-inner"><p>We use cookies and similar technologies to understand how our website is used and to improve it. You can accept all, reject all or <button type="button" class="cookie-more" data-cookie-view="prefs">customise your preferences</button>.</p><div class="cookie-actions"><button type="button" class="btn btn-ghost" data-cookie-choice="denied">Reject all</button><button type="button" class="btn btn-primary" data-cookie-choice="granted">Accept all</button></div></div>';
  }
  function prefsHTML(prefs){
    const cur=prefs||{analytics:false,ads:false};
    return '<div class="cookie-banner-inner cookie-prefs"><div class="cookie-prefs-copy"><strong>Cookie preferences</strong><p>Choose which non-essential cookies we may use. Strictly necessary storage is always on because the site cannot work without it.</p></div><div class="cookie-pref-list"><label class="cookie-pref"><input type="checkbox" checked disabled><span><strong>Strictly necessary</strong><small>Always on</small></span></label><label class="cookie-pref"><input type="checkbox" data-pref="analytics"'+(cur.analytics?' checked':'')+'><span><strong>Analytics</strong><small>Helps us understand how visitors use the site</small></span></label><label class="cookie-pref"><input type="checkbox" data-pref="ads"'+(cur.ads?' checked':'')+'><span><strong>Advertising</strong><small>Allows advertising and measurement tags to use your data</small></span></label></div><div class="cookie-actions"><button type="button" class="btn btn-ghost" data-cookie-view="banner">Back</button><button type="button" class="btn btn-primary" data-cookie-save>Save preferences</button></div></div>';
  }
  function close(){
    if(!banner) return;
    banner.remove();
    banner=null;
  }
  function render(html,focusSel){
    if(!banner){
      banner=document.createElement('div');
      banner.className='cookie-banner';
      banner.id='cookieBanner';
      banner.setAttribute('role','region');
      banner.setAttribute('aria-label','Cookie consent');
      banner.addEventListener('click',onClick);
      document.body.appendChild(banner);
    }
    banner.innerHTML=html;
    if(focusSel){
      const el=banner.querySelector(focusSel);
      if(el) el.focus();
    }
  }
  function onClick(e){
    const t=e.target;
    if(!t.closest) return;
    const choice=t.closest('[data-cookie-choice]');
    if(choice){
      const yes=choice.getAttribute('data-cookie-choice')==='granted';
      savePrefs({analytics:yes,ads:yes});
      return;
    }
    const view=t.closest('[data-cookie-view]');
    if(view){
      if(view.getAttribute('data-cookie-view')==='prefs') render(prefsHTML(readPrefs()),'.cookie-pref input:not([disabled])');
      else render(bannerHTML(),'[data-cookie-view="prefs"]');
      return;
    }
    if(t.closest('[data-cookie-save]')){
      const a=banner.querySelector('[data-pref="analytics"]');
      const d=banner.querySelector('[data-pref="ads"]');
      savePrefs({analytics:!!(a&&a.checked),ads:!!(d&&d.checked)});
    }
  }
  if(!readPrefs()) render(bannerHTML());
  document.addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('[data-cookie-settings]')){
      e.preventDefault();
      render(prefsHTML(readPrefs()),'.cookie-pref input:not([disabled])');
    }
  });
})();

// Product overview gallery: swap the main image when a thumbnail is clicked
(function(){
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-prod-thumb]');
    if(!b) return;
    var g=b.closest('.prod-gallery'); if(!g) return;
    var img=g.querySelector('.prod-stage img'); if(!img) return;
    img.src=b.getAttribute('data-src');
    img.alt=b.getAttribute('data-alt')||'';
    var t=b.getAttribute('data-title'); if(t) img.title=t;
    g.querySelectorAll('[data-prod-thumb]').forEach(function(x){
      var on=x===b; x.classList.toggle('is-active',on); x.setAttribute('aria-pressed',on?'true':'false');
    });
  });
})();
