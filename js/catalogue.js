// Product Catalogue 2027 flipbook: desktop uses StPageFlip (hard cover/back cover, soft inner pages);
// mobile stays single-page with swipe + CSS leaf animation. Both keep zoom/pan.
(function(){
  var PAGES = 12;
  var PDF = '/assets/catalogue/Your_Choice_Garments_Catalogue_2027.pdf';
  var PDF_NAME = 'Your-Choice-Garments-Catalogue-2027.pdf';

  var modal, stage, book, single, singleImg, leaf, leafFrontImg, leafBackImg, leafBackFace, counter, prevBtn, nextBtn, zoomOutBtn, zoomInBtn, zoomResetBtn, zoomVal;
  var flipEl = null, pf = null;
  var pos = 0;       // spread mode: 0 (cover) .. 6 (back cover)
  var curPage = 1;   // single mode: page number 1 .. PAGES
  var singleMode = false;
  var modeSet = false;
  var turning = false;
  var turnToken = 0;
  var turnTimer = null;
  var zoom = 1;
  var panX = 0, panY = 0;
  var ZOOM_STEPS = [1, 1.5, 2, 2.5, 3];

  function pageSrc(n){
    return '/assets/catalogue/pages/page-' + (n < 10 ? '0' + n : n) + '.webp';
  }
  function pageHdSrc(n){
    return '/assets/catalogue/pages-hd/page-' + (n < 10 ? '0' + n : n) + '.webp';
  }
  var hd = {}; // page -> loading | loaded | error
  function loadHd(n){
    if(!n || n > PAGES || hd[n]) return;
    hd[n] = 'loading';
    var im = new Image();
    im.onload = function(){
      hd[n] = 'loaded';
      if(!modal) return;
      var shown = modal.querySelectorAll('img[data-page="' + n + '"]');
      for(var i = 0; i < shown.length; i++) shown[i].src = pageHdSrc(n);
    };
    im.onerror = function(){ hd[n] = 'error'; };
    im.src = pageHdSrc(n);
  }
  function setImg(img, n){
    img.setAttribute('data-page', n);
    img.alt = 'Product Catalogue 2027, page ' + n;
    if(hd[n] === 'loaded'){
      if(img.getAttribute('src') !== pageHdSrc(n)) img.src = pageHdSrc(n);
    } else {
      var low = pageSrc(n);
      if(img.getAttribute('src') !== low) img.src = low;
      loadHd(n);
    }
  }
  function isSingleWidth(){
    return window.matchMedia('(max-width: 720px)').matches;
  }

  function build(){
    if(modal) return;
    modal = document.createElement('dialog');
    modal.id = 'catModal';
    modal.className = 'cat-modal';
    modal.setAttribute('aria-labelledby', 'catTitle');
    modal.innerHTML =
      '<div class="cat-head">' +
        '<div><p class="cat-sub">Your Choice Garments</p><h2 id="catTitle">Product Catalogue 2027</h2></div>' +
        '<div class="cat-actions">' +
          '<a class="btn btn-dl" data-catalogue-download data-loc="catalogue_modal" href="' + PDF + '" download="' + PDF_NAME + '" type="application/pdf">Download PDF</a>' +
          '<button type="button" class="cat-close" aria-label="Close catalog">&times;</button>' +
        '</div>' +
      '</div>' +
      '<div class="cat-stage">' +
        '<button type="button" class="cat-nav cat-prev" aria-label="Previous page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg></button>' +
        '<div class="cat-book">' +
          '<div class="cat-single"><img alt="" draggable="false"></div>' +
          '<div class="cat-leaf">' +
            '<div class="face front"><img alt="" draggable="false"></div>' +
            '<div class="face back"><img alt="" draggable="false"></div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="cat-nav cat-next" aria-label="Next page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg></button>' +
      '</div>' +
      '<div class="cat-foot">' +
        '<span id="catCounter" aria-live="polite"></span>' +
        '<div class="cat-zoom" role="group" aria-label="Zoom catalogue page">' +
          '<button type="button" class="cat-zbtn cat-zout" aria-label="Zoom out">&minus;</button>' +
          '<button type="button" class="cat-zval" id="catZoom" title="Reset zoom" aria-label="Reset zoom to 100%">100%</button>' +
          '<button type="button" class="cat-zbtn cat-zin" aria-label="Zoom in">+</button>' +
        '</div>' +
        '<span class="cat-hint">Swipe, click the arrows or use &larr; &rarr; keys to turn pages &middot; pinch, double-click or use + &minus; to zoom</span>' +
      '</div>';
    document.body.appendChild(modal);

    stage = modal.querySelector('.cat-stage');
    book = modal.querySelector('.cat-book');
    single = modal.querySelector('.cat-single');
    singleImg = single.querySelector('img');
    leaf = modal.querySelector('.cat-leaf');
    leafFrontImg = leaf.querySelector('.face.front img');
    leafBackImg = leaf.querySelector('.face.back img');
    leafBackFace = leaf.querySelector('.face.back');
    counter = modal.querySelector('#catCounter');
    prevBtn = modal.querySelector('.cat-prev');
    nextBtn = modal.querySelector('.cat-next');
    zoomOutBtn = modal.querySelector('.cat-zout');
    zoomInBtn = modal.querySelector('.cat-zin');
    zoomResetBtn = modal.querySelector('#catZoom');
    zoomVal = zoomResetBtn;

    modal.querySelector('.cat-close').addEventListener('click', function(){ modal.close(); });
    modal.addEventListener('click', function(e){ if(e.target === modal) modal.close(); });
    modal.addEventListener('close', function(){
      document.documentElement.classList.remove('cat-open');
      cancelTurn();
      destroyFlip();
      zoom = 1; panX = 0; panY = 0;
      applyZoom();
    });
    modal.addEventListener('keydown', function(e){
      if(e.key === 'ArrowRight'){ e.preventDefault(); next(); }
      else if(e.key === 'ArrowLeft'){ e.preventDefault(); prev(); }
      else if(e.key === '+' || e.key === '='){ e.preventDefault(); zoomStep(1); }
      else if(e.key === '-' || e.key === '_'){ e.preventDefault(); zoomStep(-1); }
      else if(e.key === '0'){ e.preventDefault(); setZoom(1); }
    });
    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);
    zoomOutBtn.addEventListener('click', function(){ zoomStep(-1); });
    zoomInBtn.addEventListener('click', function(){ zoomStep(1); });
    zoomResetBtn.addEventListener('click', function(){ setZoom(1); });

    stage.addEventListener('wheel', function(e){
      if(!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      setZoom(zoom + (e.deltaY < 0 ? 0.25 : -0.25));
    }, { passive: false });

    var pointers = new Map();
    var startX = 0, startY = 0, startId = null, pinchStart = 0, pinchZoom = 1, lastTap = 0;
    stage.addEventListener('pointerdown', function(e){
      if(e.target.closest('button')) return;
      pointers.set(e.pointerId, {x: e.clientX, y: e.clientY});
      if(pointers.size === 2){
        var pts = Array.from(pointers.values());
        pinchStart = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        pinchZoom = zoom;
        startId = null;
        return;
      }
      startId = e.pointerId; startX = e.clientX; startY = e.clientY;
      if(zoom > 1){ try{ stage.setPointerCapture(e.pointerId); }catch(err){} }
    });
    stage.addEventListener('pointermove', function(e){
      var p = pointers.get(e.pointerId);
      if(!p) return;
      var mx = e.clientX - p.x, my = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if(pointers.size === 2 && pinchStart > 0){
        var pts = Array.from(pointers.values());
        var dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        setZoom(pinchZoom * dist / pinchStart);
        return;
      }
      if(startId === e.pointerId && zoom > 1){
        panX += mx; panY += my;
        applyZoom();
      }
    });
    function endPointer(e){
      pointers.delete(e.pointerId);
      if(pointers.size < 2) pinchStart = 0;
      if(startId !== e.pointerId) return;
      startId = null;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if(Math.abs(dx) < 8 && Math.abs(dy) < 8){
        var now = Date.now();
        if(now - lastTap < 350){ lastTap = 0; setZoom(zoom > 1 ? 1 : 2); }
        else lastTap = now;
        return;
      }
      if(zoom > 1 || !singleMode) return;
      if(Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
      if(dx < 0) next(); else prev();
    }
    stage.addEventListener('pointerup', endPointer);
    stage.addEventListener('pointercancel', function(e){ pointers.delete(e.pointerId); pinchStart = 0; startId = null; });

    window.addEventListener('resize', function(){ if(modal.open){ applyMode(); applyZoom(); } });
  }

  function destroyFlip(){
    if(pf){ try{ pf.destroy(); }catch(err){} }
    pf = null;
    if(flipEl && flipEl.parentNode) flipEl.parentNode.removeChild(flipEl);
    flipEl = null;
  }
  function loadAroundIdx(idx){
    if(idx <= 0){ loadHd(1); loadHd(2); loadHd(3); loadHd(4); }
    else if(idx >= PAGES - 1){ loadHd(PAGES); loadHd(PAGES - 1); loadHd(PAGES - 2); }
    else { loadHd(idx); loadHd(idx + 1); loadHd(idx + 2); loadHd(idx + 3); }
  }
  function updateFlipUI(idx){
    if(!counter) return;
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= PAGES - 1;
    if(idx === 0) counter.textContent = 'Cover \u00b7 ' + PAGES + ' pages';
    else if(idx >= PAGES - 1) counter.textContent = 'Back cover';
    else counter.textContent = 'Pages ' + (idx + 1) + '-' + (idx + 2) + ' of ' + PAGES;
    loadAroundIdx(idx);
  }
  function initFlip(startIdx){
    destroyFlip();
    flipEl = document.createElement('div');
    flipEl.className = 'cat-flip';
    book.insertBefore(flipEl, book.firstChild);
    var pages = [];
    for(var n = 1; n <= PAGES; n++){
      var pg = document.createElement('div');
      pg.className = 'cat-page';
      pg.setAttribute('data-density', (n === 1 || n === PAGES) ? 'hard' : 'soft');
      var img = document.createElement('img');
      img.alt = 'Product Catalogue 2027, page ' + n;
      img.draggable = false;
      img.setAttribute('data-page', n);
      img.src = hd[n] === 'loaded' ? pageHdSrc(n) : pageSrc(n);
      pg.appendChild(img);
      pages.push(pg);
    }
    pf = new St.PageFlip(flipEl, {
      width: 595, height: 842,
      size: 'stretch', autoSize: true,
      minWidth: 220, maxWidth: 640, minHeight: 300, maxHeight: 905,
      showCover: true, usePortrait: false,
      flippingTime: 700, maxShadowOpacity: 0.6,
      swipeDistance: 30, showPageCorners: true,
      disableFlipByClick: true, mobileScrollSupport: true,
      startPage: startIdx
    });
    pf.on('flip', function(e){
      if(singleMode) return;
      var idx = e.data;
      pos = idx === 0 ? 0 : idx === PAGES - 1 ? 6 : (idx + 1) / 2;
      updateFlipUI(idx);
    });
    pf.loadFromHTML(pages);
    loadAroundIdx(startIdx);
  }

  function clampPan(){
    var maxX = Math.max(0, (book.offsetWidth * zoom - stage.clientWidth) / 2);
    var maxY = Math.max(0, (book.offsetHeight * zoom - stage.clientHeight) / 2);
    panX = Math.max(-maxX, Math.min(maxX, panX));
    panY = Math.max(-maxY, Math.min(maxY, panY));
  }
  function applyZoom(){
    if(!book) return;
    if(zoom <= 1){ zoom = 1; panX = 0; panY = 0; }
    clampPan();
    book.style.transform = zoom === 1 ? '' : 'translate(' + panX + 'px,' + panY + 'px) scale(' + zoom + ')';
    modal.classList.toggle('is-zoomed', zoom > 1);
    zoomVal.textContent = Math.round(zoom * 100) + '%';
    zoomOutBtn.disabled = zoom <= 1.001;
    zoomInBtn.disabled = zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1] - 0.001;
  }
  function setZoom(z){
    z = Math.max(1, Math.min(ZOOM_STEPS[ZOOM_STEPS.length - 1], z));
    if(z === zoom) return;
    zoom = z;
    applyZoom();
  }
  function zoomStep(dir){
    var cur = zoom;
    if(dir > 0){
      for(var i = 0; i < ZOOM_STEPS.length; i++){ if(ZOOM_STEPS[i] > cur + 0.01){ setZoom(ZOOM_STEPS[i]); return; } }
    } else {
      for(var j = ZOOM_STEPS.length - 1; j >= 0; j--){ if(ZOOM_STEPS[j] < cur - 0.01){ setZoom(ZOOM_STEPS[j]); return; } }
    }
  }

  function renderSingle(){
    setImg(singleImg, curPage);
    loadHd(curPage + 1); loadHd(curPage - 1);
    prevBtn.disabled = curPage === 1;
    nextBtn.disabled = curPage === PAGES;
    counter.textContent = 'Page ' + curPage + ' of ' + PAGES;
  }

  function cancelTurn(){
    turnToken++;
    turning = false;
    if(turnTimer){ clearTimeout(turnTimer); turnTimer = null; }
    if(leaf){
      leaf.style.transition = 'none';
      leaf.classList.remove('is-active');
    }
  }

  function animateLeaf(frontN, backN, fromDeg, toDeg, done){
    turning = true;
    var token = ++turnToken;

    setImg(leafFrontImg, frontN);
    if(backN){
      setImg(leafBackImg, backN);
      leafBackFace.style.visibility = '';
    } else {
      leafBackImg.removeAttribute('src');
      leafBackImg.removeAttribute('data-page');
      leafBackFace.style.visibility = 'hidden';
    }

    leaf.style.transition = 'none';
    leaf.style.transform = 'rotateY(' + fromDeg + 'deg)';
    leaf.classList.add('is-active');
    void leaf.offsetWidth;
    leaf.style.transition = '';
    leaf.style.transform = 'rotateY(' + toDeg + 'deg)';

    var finished = false;
    function finish(){
      if(finished || token !== turnToken) return;
      finished = true;
      leaf.removeEventListener('transitionend', onEnd);
      if(turnTimer){ clearTimeout(turnTimer); turnTimer = null; }
      leaf.style.transition = 'none';
      leaf.classList.remove('is-active');
      turning = false;
      done();
      if(isSingleWidth() !== singleMode) applyMode();
    }
    function onEnd(e){ if(e.target === leaf && e.propertyName === 'transform') finish(); }
    leaf.addEventListener('transitionend', onEnd);
    turnTimer = setTimeout(finish, 900);
  }

  function next(){
    if(turning || !modal || !modal.open) return;
    if(singleMode){
      if(curPage >= PAGES) return;
      var from = curPage, to = curPage + 1;
      setImg(singleImg, to);
      animateLeaf(from, 0, 0, -180, function(){ curPage = to; renderSingle(); });
    } else {
      if(!pf || pf.getState() !== 'read') return;
      if(pf.getCurrentPageIndex() >= PAGES - 1) return;
      pf.flipNext('bottom');
    }
  }
  function prev(){
    if(turning || !modal || !modal.open) return;
    if(singleMode){
      if(curPage <= 1) return;
      var from = curPage, to = curPage - 1;
      animateLeaf(to, 0, -180, 0, function(){ curPage = to; renderSingle(); });
    } else {
      if(!pf || pf.getState() !== 'read') return;
      if(pf.getCurrentPageIndex() <= 0) return;
      pf.flipPrev('bottom');
    }
  }

  function applyMode(){
    if(!modal || turning) return;
    var sm = isSingleWidth();
    if(sm !== singleMode && modeSet){
      if(sm){
        curPage = pos === 0 ? 1 : pos === 6 ? PAGES : 2 * pos;
      } else {
        pos = Math.min(6, Math.floor(curPage / 2));
      }
    }
    singleMode = sm;
    modeSet = true;
    modal.classList.toggle('is-single', singleMode);
    if(singleMode){
      destroyFlip();
      renderSingle();
    } else if(!pf){
      cancelTurn();
      var startIdx = pos === 0 ? 0 : pos === 6 ? PAGES - 1 : 2 * pos - 1;
      initFlip(startIdx);
    }
  }

  var preloaded = false;
  function preload(){
    if(preloaded) return;
    preloaded = true;
    for(var i = 1; i <= 4; i++) loadHd(i);
  }

  function open(){
    build();
    cancelTurn();
    destroyFlip();
    preloaded = false;
    pos = 0;
    curPage = 1;
    modeSet = false;
    zoom = 1; panX = 0; panY = 0;
    if(!modal.open) modal.showModal();
    document.documentElement.classList.add('cat-open');
    applyMode();
    applyZoom();
    preload();
    modal.querySelector('.cat-close').focus();
  }

  document.addEventListener('click', function(e){
    var trigger = e.target.closest && e.target.closest('[data-catalog-open]');
    if(!trigger) return;
    e.preventDefault();
    open();
  });
})();
