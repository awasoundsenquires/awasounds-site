/* gallery-cinema.js, scroll-world config for the Gallery page
   Mounts on #gallery-world. Requires cinematic-engine.js loaded first. */
(function () {
  if (typeof window.mountScrollWorld !== 'function') return;
  var el = document.getElementById('gallery-world');
  if (!el) return;

  window.mountScrollWorld(el, {
    brand:      { name: 'Awa Sounds', href: 'index.html' },
    diveScroll: 1.6,
    hint:       'scroll to look around',
    nav:        false,
    atmosphere: true,

    sections: [
      {
        id:          'awa-gallery',
        label:       'Gallery',
        still:       'assets/img/gen-hero-chrome.jpg',
        stillMobile: 'assets/img/gen-hero-chrome.jpg',
        clip:        'assets/img/gallery-scroll.mp4',
        clipMobile:  'assets/img/gallery-scroll.mp4',
        scroll: 1.8, linger: 0.4,
        accent:  '#c9ced6',
        eyebrow: 'Behind the Scenes',
        title:   'The world\nof Awa Sounds.',
        cta: {
          primary:   { label: 'Book the Studio', href: 'studio.html' },
          secondary: { label: 'Browse Cover Art', href: 'cover-store.html' }
        }
      }
    ],

    connectors:       [],
    connectorsMobile: []
  });
})();
