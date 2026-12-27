/* Google review slideshow for the homepage.
   The bundled slides are a snapshot of the public Google Business Profile reviews.
   When YCG.placesApiKey is set, the rating and slides refresh from Google Places API (New). */
(function(){
  var slider = document.getElementById('reviewsSlider');
  var track = document.getElementById('reviewsTrack');
  var dotsEl = document.getElementById('reviewsDots');
  var controls = document.getElementById('reviewsControls');
  var prevBtn = document.getElementById('reviewsPrev');
  var nextBtn = document.getElementById('reviewsNext');
  var pauseBtn = document.getElementById('reviewsPause');
  if(!slider || !track || !controls) return;

  var INTERVAL = 6500;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer = null, snapTimer = null, pending = null, index = 0, count = 0;
  var hovering = false, focusWithin = false, userPaused = false, touching = false;

  var pauseIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/></svg>';
  var playIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z"/></svg>';

  function slides(){ return track.querySelectorAll('.tst-slide:not([data-clone])'); }

  function stop(){
    if(timer){ clearInterval(timer); timer = null; }
  }
  function start(){
    stop();
    if(reduce || count < 2 || userPaused || hovering || focusWithin || touching || document.hidden) return;
    timer = setInterval(function(){ go(index + 1); }, INTERVAL);
  }

  function clearSnapTimer(){
    if(snapTimer){ clearTimeout(snapTimer); snapTimer = null; }
  }
  function setPos(p, instant){
    if(instant){
      track.classList.add('is-snapping');
      track.style.transform = 'translateX(' + (-p * 100) + '%)';
      void track.offsetWidth;
      track.classList.remove('is-snapping');
    } else {
      track.style.transform = 'translateX(' + (-p * 100) + '%)';
    }
  }
  function paint(){
    var list = slides();
    for(var k = 0; k < list.length; k++){
      if(k === index) list[k].removeAttribute('aria-hidden');
      else list[k].setAttribute('aria-hidden', 'true');
    }
    if(dotsEl){
      var dots = dotsEl.children;
      for(var j = 0; j < dots.length; j++){
        if(j === index){
          dots[j].classList.add('is-active');
          dots[j].setAttribute('aria-current', 'true');
        } else {
          dots[j].classList.remove('is-active');
          dots[j].removeAttribute('aria-current');
        }
      }
    }
  }
  function finishSnap(){
    clearSnapTimer();
    if(!pending) return;
    index = pending.index;
    pending = null;
    setPos(index + 1, true);
    paint();
  }
  function go(i){
    if(!count) return;
    if(count < 2){ index = 0; setPos(0, true); paint(); return; }
    if(pending) finishSnap();
    if(reduce){
      index = ((i % count) + count) % count;
      setPos(index + 1, true);
      paint();
      return;
    }
    if(i >= count){
      pending = { index: 0, pos: 1 };
      setPos(count + 1, false);
      snapTimer = setTimeout(finishSnap, 750);
      return;
    }
    if(i < 0){
      pending = { index: count - 1, pos: count };
      setPos(0, false);
      snapTimer = setTimeout(finishSnap, 750);
      return;
    }
    index = i;
    setPos(index + 1, false);
    paint();
  }
  track.addEventListener('transitionend', function(e){
    if(e.target === track && e.propertyName === 'transform') finishSnap();
  });

  function buildDots(){
    if(!dotsEl) return;
    dotsEl.innerHTML = '';
    for(var i = 0; i < count; i++){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tst-dot';
      b.setAttribute('aria-label', 'Show review ' + (i + 1) + ' of ' + count);
      b.addEventListener('click', (function(n){
        return function(){ go(n); start(); };
      })(i));
      dotsEl.appendChild(b);
    }
  }

  function setup(){
    stop();
    clearSnapTimer();
    pending = null;
    var clones = track.querySelectorAll('.tst-slide[data-clone]');
    for(var c = 0; c < clones.length; c++) clones[c].parentNode.removeChild(clones[c]);
    count = slides().length;
    controls.hidden = count < 2;
    if(pauseBtn) pauseBtn.hidden = reduce;
    buildDots();
    if(count > 1){
      var real = slides();
      var firstClone = real[0].cloneNode(true);
      var lastClone = real[count - 1].cloneNode(true);
      firstClone.setAttribute('data-clone', 'true');
      firstClone.setAttribute('aria-hidden', 'true');
      lastClone.setAttribute('data-clone', 'true');
      lastClone.setAttribute('aria-hidden', 'true');
      track.insertBefore(lastClone, real[0]);
      track.appendChild(firstClone);
    }
    index = 0;
    setPos(count > 1 ? 1 : 0, true);
    paint();
    start();
  }

  if(prevBtn) prevBtn.addEventListener('click', function(){ go(index - 1); start(); });
  if(nextBtn) nextBtn.addEventListener('click', function(){ go(index + 1); start(); });
  if(pauseBtn) pauseBtn.addEventListener('click', function(){
    userPaused = !userPaused;
    pauseBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
    pauseBtn.setAttribute('aria-label', userPaused ? 'Play slideshow' : 'Pause slideshow');
    pauseBtn.innerHTML = userPaused ? playIcon : pauseIcon;
    if(userPaused) stop(); else start();
  });

  slider.addEventListener('mouseenter', function(){ hovering = true; stop(); });
  slider.addEventListener('mouseleave', function(){ hovering = false; start(); });
  slider.addEventListener('focusin', function(e){
    if(e.target && e.target.matches && e.target.matches(':focus-visible')){ focusWithin = true; stop(); }
  });
  slider.addEventListener('focusout', function(){ focusWithin = false; start(); });

  var touchX = 0, touchY = 0;
  slider.addEventListener('touchstart', function(e){
    touching = true;
    stop();
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, {passive: true});
  slider.addEventListener('touchend', function(e){
    touching = false;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    if(Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)){
      go(index + (dx < 0 ? 1 : -1));
    }
    start();
  }, {passive: true});

  document.addEventListener('visibilitychange', start);

  setup();

  /* ---------- optional live refresh via Google Places API (New) ---------- */
  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function starMarkup(rating){
    var n = Math.max(1, Math.min(5, Math.round(Number(rating) || 5)));
    var out = '★★★★★'.slice(0, n);
    if(n < 5) out += '<span class="off">' + '★'.repeat(5 - n) + '</span>';
    return out;
  }
  function initials(name){
    var w = String(name || '').trim().split(/\s+/).filter(Boolean);
    if(!w.length) return 'G';
    return (w.length > 1 ? w[0][0] + w[1][0] : w[0].slice(0, 2)).toUpperCase();
  }
  function dateLabel(r){
    if(r.publishTime){
      var d = new Date(r.publishTime);
      if(!isNaN(d)) return d.toLocaleDateString('en-GB', {day:'numeric', month:'long', year:'numeric'});
    }
    return r.relativePublishTimeDescription || '';
  }
  function slideMarkup(r, i, total){
    var name = (r.authorAttribution && r.authorAttribution.displayName) || 'Google user';
    var rating = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5)));
    var text = (r.text && r.text.text) || (r.originalText && r.originalText.text) || '';
    var date = dateLabel(r);
    return '<article class="tst-slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + total + '"' + (i ? ' aria-hidden="true"' : '') + '>' +
      '<div class="tst-paper"><div class="tst-card"><div class="tst-card-inner">' +
        '<div class="tst-who"><span class="tst-avatar" aria-hidden="true">' + esc(initials(name)) + '</span>' +
        '<div class="tst-who-text"><h3 class="tst-name">' + esc(name) + '</h3>' +
        '<p class="tst-role">Google review' + (date ? ' · ' + esc(date) : '') + '</p></div></div>' +
        '<span class="tst-card-stars" role="img" aria-label="' + rating + ' out of 5 stars"><span aria-hidden="true">' + starMarkup(rating) + '</span></span>' +
        '<blockquote class="tst-quote"><p>' + esc(text) + '</p></blockquote>' +
      '</div></div></div></article>';
  }

  var cfg = window.YCG || {};
  var key = (cfg.placesApiKey || '').trim();
  var placeId = slider.getAttribute('data-place-id');
  if(!key || !placeId || !window.fetch) return;

  fetch('https://places.googleapis.com/v1/places/' + encodeURIComponent(placeId) + '?fields=rating,userRatingCount,reviews', {
    headers: {'X-Goog-Api-Key': key}
  })
    .then(function(r){ return r.ok ? r.json() : Promise.reject(new Error('reviews ' + r.status)); })
    .then(function(place){
      var reviews = Array.isArray(place.reviews) ? place.reviews.filter(function(r){
        return r && ((r.text && r.text.text) || (r.originalText && r.originalText.text));
      }).slice(0, 8) : [];
      if(!reviews.length) return;
      if(typeof place.rating === 'number'){
        var ratingEl = document.getElementById('reviewsRating');
        if(ratingEl) ratingEl.textContent = place.rating.toFixed(1);
        var scoreStars = slider.parentNode.querySelector('.tst-score-stars');
        if(scoreStars) scoreStars.setAttribute('aria-label', 'Rated ' + place.rating.toFixed(1) + ' out of 5 on Google');
      }
      if(place.userRatingCount){
        var countEl = document.getElementById('reviewsCount');
        if(countEl) countEl.textContent = place.userRatingCount + ' Google reviews';
      }
      track.innerHTML = reviews.map(function(r, i){ return slideMarkup(r, i, reviews.length); }).join('');
      setup();
    })
    .catch(function(){});
})();
