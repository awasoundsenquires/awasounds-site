/* releases-cinema.js, scroll-world config for the Releases page
   Mounts on #releases-world. Requires cinematic-engine.js loaded first. */
(function () {
  if (typeof window.mountScrollWorld !== 'function') return;
  var el = document.getElementById('releases-world');
  if (!el) return;

  window.mountScrollWorld(el, {
    brand:      { name: 'Awa Sounds', href: 'index.html' },
    diveScroll: 1.6,
    hint:       'scroll to hear the label',
    nav:        false,
    atmosphere: true,

    sections: [
      {
        id:          'awa-releases',
        label:       'Releases',
        still:       'assets/img/gen-hero-chrome.jpg',
        stillMobile: 'assets/img/gen-hero-chrome.jpg',
        clip:        'assets/img/releases-scroll.mp4',
        clipMobile:  'assets/img/releases-scroll.mp4',
        scroll: 1.8, linger: 0.4,
        accent:  '#c9ced6',
        eyebrow: 'New Music',
        title:   'Latest\nreleases.',
        cta: {
          primary:   { label: 'Meet the Artists', href: 'roster.html' },
          secondary: { label: 'Browse the Beats', href: 'beat-store.html' }
        }
      }
    ],

    connectors:       [],
    connectorsMobile: []
  });
})();
