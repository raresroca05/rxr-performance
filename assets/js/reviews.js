/**
 * RXR Performance — Google Reviews loader.
 *
 * SETUP:
 *   1. Get a Google Maps JavaScript API key with "Places API" enabled:
 *      https://console.cloud.google.com/google/maps-apis
 *   2. Find your Google Place ID (Place ID Finder):
 *      https://developers.google.com/maps/documentation/places/web-service/place-id
 *   3. Edit the CONFIG block below with both values.
 *   4. Add this domain to the API key's referrer restrictions for security.
 *
 * Until configured, the page shows the static fallback reviews already in HTML.
 */
(function () {
  'use strict';

  const CONFIG = {
    // TODO: replace with your Google Maps JavaScript API key.
    apiKey: '',
    // TODO: replace with your Google Place ID (Place ID Finder link above).
    placeId: '',
    // Public Google reviews page; updated to point to your place when placeId is set.
    fallbackReviewsUrl: 'https://www.google.com/search?q=RXR+Performance+Cluj+Napoca',
    maxReviews: 6
  };

  function updateReviewsLink() {
    const link = document.getElementById('google-reviews-link');
    if (!link) return;
    if (CONFIG.placeId) {
      link.href = `https://search.google.com/local/reviews?placeid=${encodeURIComponent(CONFIG.placeId)}`;
    } else {
      link.href = CONFIG.fallbackReviewsUrl;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function reviewCard(review) {
    const author = escapeHtml((review.author_name || 'Anonim').trim());
    const text = review.text || '';
    const truncated = escapeHtml(text.length > 220 ? text.slice(0, 220).trim() + '…' : text);
    return '<blockquote><p>„' + truncated + '”</p><footer>' + author + ', recenzie Google</footer></blockquote>';
  }

  function injectReviews(place) {
    if (!place) return;

    if (place.rating) {
      const ratingValue = document.getElementById('reviews-rating-value');
      const ratingCount = document.getElementById('reviews-rating-count');
      if (ratingValue) ratingValue.textContent = Number(place.rating).toFixed(1).replace('.', ',');
      if (ratingCount && place.user_ratings_total) {
        ratingCount.textContent = `${place.user_ratings_total} recenzii Google`;
      }
    }

    const reviews = (place.reviews || []).slice(0, CONFIG.maxReviews);
    if (!reviews.length) return;
    const grid = document.getElementById('reviews-grid');
    if (!grid) return;
    grid.innerHTML = reviews.map(reviewCard).join('');
  }

  function loadGoogleMapsSdk() {
    return new Promise(function (resolve, reject) {
      if (window.google && window.google.maps && window.google.maps.places) {
        resolve(window.google);
        return;
      }
      const cb = '__rxrReviewsCb_' + Date.now();
      window[cb] = function () { resolve(window.google); delete window[cb]; };
      const script = document.createElement('script');
      script.src = 'https://maps.googleapis.com/maps/api/js?key=' + encodeURIComponent(CONFIG.apiKey) + '&libraries=places&callback=' + cb;
      script.async = true;
      script.defer = true;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  function fetchPlaceDetails() {
    return loadGoogleMapsSdk().then(function () {
      return new Promise(function (resolve, reject) {
        const container = document.createElement('div');
        const service = new window.google.maps.places.PlacesService(container);
        service.getDetails(
          { placeId: CONFIG.placeId, fields: ['name', 'rating', 'user_ratings_total', 'reviews'] },
          function (place, status) {
            if (status === window.google.maps.places.PlacesServiceStatus.OK) {
              resolve(place);
            } else {
              reject(new Error('Google Places status: ' + status));
            }
          }
        );
      });
    });
  }

  function init() {
    updateReviewsLink();
    if (!CONFIG.apiKey || !CONFIG.placeId) {
      // Static fallback already rendered in HTML — nothing else to do.
      return;
    }
    fetchPlaceDetails().then(injectReviews).catch(function (err) {
      // Keep the static reviews in place if the API call fails.
      if (window.console) console.warn('[RXR reviews] live reviews unavailable —', err.message);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
