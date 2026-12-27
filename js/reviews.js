/* Live Google reviews for the homepage section.
   When YCG.placesApiKey is set, refresh the rating and cards from Google Places API (New);
   otherwise the bundled Google snapshot in index.html stays in place. */
(function(){
  var grid = document.getElementById('reviewsGrid');
  var cfg = window.YCG || {};
  var key = (cfg.placesApiKey || '').trim();
  if(!grid || !key || !window.fetch) return;
  var placeId = grid.getAttribute('data-place-id');
  if(!placeId) return;

  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function stars(rating){
    var n = Math.max(1, Math.min(5, Math.round(Number(rating) || 5)));
    return '★★★★★'.slice(0, n) + (n < 5 ? '<span class="off">' + '★'.repeat(5 - n) + '</span>' : '');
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
  function card(r){
    var name = (r.authorAttribution && r.authorAttribution.displayName) || 'Google user';
    var rating = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5)));
    var text = (r.text && r.text.text) || (r.originalText && r.originalText.text) || '';
    return '<article class="review-card">' +
      '<div class="review-top">' +
        '<span class="review-stars" role="img" aria-label="' + rating + ' out of 5 stars"><span aria-hidden="true">' + stars(rating) + '</span></span>' +
        '<span class="review-src"><span class="review-gmini" aria-hidden="true">G</span>Google review</span>' +
      '</div>' +
      '<blockquote class="review-quote"><p>' + esc(text) + '</p></blockquote>' +
      '<div class="review-by">' +
        '<span class="review-avatar" aria-hidden="true">' + esc(initials(name)) + '</span>' +
        '<span class="review-meta"><strong>' + esc(name) + '</strong><span>' + esc(dateLabel(r)) + '</span></span>' +
      '</div>' +
    '</article>';
  }

  fetch('https://places.googleapis.com/v1/places/' + encodeURIComponent(placeId) + '?fields=rating,userRatingCount,reviews', {
    headers: {'X-Goog-Api-Key': key}
  })
    .then(function(r){ return r.ok ? r.json() : Promise.reject(new Error('reviews ' + r.status)); })
    .then(function(place){
      var reviews = Array.isArray(place.reviews) ? place.reviews.filter(function(r){
        return r && ((r.text && r.text.text) || (r.originalText && r.originalText.text));
      }).slice(0, 5) : [];
      if(!reviews.length) return;
      if(typeof place.rating === 'number'){
        var ratingEl = document.getElementById('reviewsRating');
        if(ratingEl) ratingEl.textContent = place.rating.toFixed(1);
        var tagStars = document.querySelector('.reviews-tag-stars');
        if(tagStars) tagStars.setAttribute('aria-label', 'Rated ' + place.rating.toFixed(1) + ' out of 5 on Google');
      }
      if(place.userRatingCount){
        var countEl = document.getElementById('reviewsCount');
        if(countEl) countEl.textContent = 'from ' + place.userRatingCount + ' Google reviews';
      }
      grid.innerHTML = reviews.map(card).join('');
    })
    .catch(function(){});
})();
