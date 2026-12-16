/* studio-cinema.js, scroll-world config for the Recording Studio page
   Mounts on #studio-world. Requires cinematic-engine.js loaded first. */
(function () {
  if (typeof window.mountScrollWorld !== 'function') return;
  var el = document.getElementById('studio-world');
  if (!el) return;

  window.mountScrollWorld(el, {
    brand:      { name: 'Awa Sounds', href: 'index.html' },
    diveScroll: 1.6,
    hint:       'scroll to enter the room',
    nav:        false,
    atmosphere: true,

    sections: [
      {
        id:          'awa-studio',
        label:       'Recording Studio',
        still:       'assets/img/gen-hero-chrome.jpg',
        stillMobile: 'assets/img/gen-hero-chrome.jpg',
        clip:        'assets/img/studio-room-scroll.mp4',
        clipMobile:  'assets/img/studio-room-scroll.mp4',
        scroll: 1.8, linger: 0.4,
        accent:  '#c9ced6',
        eyebrow: 'Recording Studio',
        title:   'Where the\nrecords get made.',
        cta: {
          primary:   { label: 'Book a Session', href: 'contact.html' },
          secondary: { label: 'Hear the Label', href: 'releases.html' }
        }
      }
    ],

    connectors:       [],
    connectorsMobile: []
  });
})();
