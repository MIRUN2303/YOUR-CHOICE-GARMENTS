// Product Catalogue 2027 flipbook: desktop spread, mobile single page, swipe + paper-turn animation.
(function(){
  var PAGES = 12;
  var PDF = 'assets/Your-Choice-Garments-Catalogue-2027.pdf';
  var PDF_NAME = 'Your-Choice-Garments-Catalogue-2027.pdf';

  var modal, stage, book, leftSlot, rightSlot, leftImg, rightImg, single, singleImg, leaf, leafFrontImg, leafBackImg, leafBackFace, counter, prevBtn, nextBtn;
  var pos = 0;       // spread mode: leaves turned, 0 (cover) .. 6 (back cover)
  var curPage = 1;   // single mode: page number 1 .. PAGES
  var singleMode = false;
  var modeSet = false;
  var turning = false;
  var turnToken = 0;
  var turnTimer = null;

  function pageSrc(n){
    return 'assets/catalogue/pages/page-' + (n < 10 ? '0' + n : n) + '.webp';
  }
  function setImg(img, n){
    var src = pageSrc(n);
    if(img.getAttribute('src') !== src) img.src = src;
    img.alt = 'Product Catalogue 2027, page ' + n;
  }
  function setSlot(slot, img, n){
    if(n){
      setImg(img, n);
      slot.classList.remove('is-empty');
    } else {
      slot.classList.add('is-empty');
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
          '<a class="btn btn-dl" href="' + PDF + '" download="' + PDF_NAME + '" type="application/pdf">Download PDF</a>' +
          '<button type="button" class="cat-close" aria-label="Close catalog">&times;</button>' +
        '</div>' +
      '</div>' +
      '<div class="cat-stage">' +
        '<button type="button" class="cat-nav cat-prev" aria-label="Previous page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg></button>' +
        '<div class="cat-book">' +
          '<div class="cat-slot left"><img alt="" draggable="false"></div>' +
          '<div class="cat-slot right"><img alt="" draggable="false"></div>' +
          '<div class="cat-single"><img alt="" draggable="false"></div>' +
          '<div class="cat-leaf">' +
            '<div class="face front"><img alt="" draggable="false"></div>' +
            '<div class="face back"><img alt="" draggable="false"></div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="cat-nav cat-next" aria-label="Next page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg></button>' +
      '</div>' +
      '<div class="cat-foot"><span id="catCounter" aria-live="polite"></span><span class="cat-hint">Swipe, click the arrows or use &larr; &rarr; keys to turn pages</span></div>';
    document.body.appendChild(modal);

    stage = modal.querySelector('.cat-stage');
    book = modal.querySelector('.cat-book');
    leftSlot = modal.querySelector('.cat-slot.left');
    rightSlot = modal.querySelector('.cat-slot.right');
    leftImg = leftSlot.querySelector('img');
    rightImg = rightSlot.querySelector('img');
    single = modal.querySelector('.cat-single');
    singleImg = single.querySelector('img');
    leaf = modal.querySelector('.cat-leaf');
    leafFrontImg = leaf.querySelector('.face.front img');
    leafBackImg = leaf.querySelector('.face.back img');
    leafBackFace = leaf.querySelector('.face.back');
    counter = modal.querySelector('#catCounter');
    prevBtn = modal.querySelector('.cat-prev');
    nextBtn = modal.querySelector('.cat-next');

    modal.querySelector('.cat-close').addEventListener('click', function(){ modal.close(); });
    modal.addEventListener('click', function(e){ if(e.target === modal) modal.close(); });
    modal.addEventListener('close', function(){
      document.documentElement.classList.remove('cat-open');
      cancelTurn();
    });
    modal.addEventListener('keydown', function(e){
      if(e.key === 'ArrowRight'){ e.preventDefault(); next(); }
      else if(e.key === 'ArrowLeft'){ e.preventDefault(); prev(); }
    });
    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);

    var startX = 0, startY = 0, startId = null;
    stage.addEventListener('pointerdown', function(e){
      if(e.target.closest('button')) return;
      startId = e.pointerId; startX = e.clientX; startY = e.clientY;
    });
    stage.addEventListener('pointerup', function(e){
      if(startId !== e.pointerId) return;
      startId = null;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if(Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
      if(dx < 0) next(); else prev();
    });
    stage.addEventListener('pointercancel', function(){ startId = null; });

    window.addEventListener('resize', function(){ if(modal.open) applyMode(); });
  }

  function renderSpread(){
    var L = pos === 0 ? 0 : 2 * pos;
    var R = pos === 6 ? 0 : 2 * pos + 1;
    setSlot(leftSlot, leftImg, L);
    setSlot(rightSlot, rightImg, R);
    prevBtn.disabled = pos === 0;
    nextBtn.disabled = pos === 6;
    counter.textContent = pos === 0 ? 'Cover · ' + PAGES + ' pages' : pos === 6 ? 'Back cover' : 'Pages ' + L + '–' + R + ' of ' + PAGES;
  }
  function renderSingle(){
    setImg(singleImg, curPage);
    prevBtn.disabled = curPage === 1;
    nextBtn.disabled = curPage === PAGES;
    counter.textContent = 'Page ' + curPage + ' of ' + PAGES;
  }
  function render(){
    if(singleMode) renderSingle(); else renderSpread();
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
      if(pos >= 6) return;
      var p = pos, np = pos + 1;
      setSlot(rightSlot, rightImg, np === 6 ? 0 : 2 * np + 1);
      animateLeaf(2 * p + 1, 2 * np, 0, -180, function(){ pos = np; renderSpread(); });
    }
  }
  function prev(){
    if(turning || !modal || !modal.open) return;
    if(singleMode){
      if(curPage <= 1) return;
      var from = curPage, to = curPage - 1;
      animateLeaf(to, 0, -180, 0, function(){ curPage = to; renderSingle(); });
    } else {
      if(pos <= 0) return;
      var p = pos, np = pos - 1;
      setSlot(leftSlot, leftImg, np === 0 ? 0 : 2 * np);
      animateLeaf(2 * np + 1, 2 * p, -180, 0, function(){ pos = np; renderSpread(); });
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
    render();
  }

  var preloaded = false;
  function preload(){
    if(preloaded) return;
    preloaded = true;
    for(var i = 1; i <= PAGES; i++){
      var im = new Image();
      im.src = pageSrc(i);
    }
  }

  function open(){
    build();
    cancelTurn();
    preloaded = false;
    pos = 0;
    curPage = 1;
    modeSet = false;
    applyMode();
    if(!modal.open) modal.showModal();
    document.documentElement.classList.add('cat-open');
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
