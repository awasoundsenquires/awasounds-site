/* roster-cinema.js, scroll-world config for the The Roster page
   Mounts on #roster-world. Requires cinematic-engine.js loaded first. */
(function () {
  if (typeof window.mountScrollWorld !== 'function') return;
  var el = document.getElementById('roster-world');
  if (!el) return;

  window.mountScrollWorld(el, {
    brand:      { name: 'Awa Sounds', href: 'index.html' },
    diveScroll: 1.6,
    hint:       'scroll to meet the artists',
    nav:        false,
    atmosphere: true,

    sections: [
      {
        id:          'awa-roster',
        label:       'The Roster',
        still:       'assets/img/gen-hero-chrome.jpg',
        stillMobile: 'assets/img/gen-hero-chrome.jpg',
        clip:        'assets/img/roster-scroll.mp4',
        clipMobile:  'assets/img/roster-scroll.mp4',
        scroll: 1.8, linger: 0.4,
        accent:  '#c9ced6',
        eyebrow: 'The Artists',
        title:   'The people\nbehind the sound.',
        cta: {
          primary:   { label: 'Submit Your Demo', href: 'contact.html' },
          secondary: { label: 'Hear the Releases', href: 'releases.html' }
        }
      }
    ],

    connectors:       [],
    connectorsMobile: []
  });
})();
