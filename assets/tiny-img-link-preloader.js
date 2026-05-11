/**
 * Lightweight image preloader for links that expose image URLs via data attributes.
 * Keeps behavior no-op when no eligible links are present.
 */
(function () {
    "use strict";
  
    function preloadImage(url) {
      if (!url) return;
      var img = new Image();
      img.decoding = "async";
      img.src = url;
    }
  
    function onPointerEnter(event) {
      var el = event.currentTarget;
      if (!el) return;
  
      var imageUrl = el.getAttribute("data-preload-image") || el.dataset.preloadImage;
      preloadImage(imageUrl);
    }
  
    function init() {
      var links = document.querySelectorAll("[data-preload-image]");
      if (!links.length) return;
  
      links.forEach(function (link) {
        link.addEventListener("pointerenter", onPointerEnter, { passive: true });
        link.addEventListener("focus", onPointerEnter, { passive: true });
      });
    }
  
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  })();
  