/* contact-cinema.js, scroll-world config for the Contact page
   Mounts on #contact-world. Requires cinematic-engine.js loaded first. */
(function () {
  if (typeof window.mountScrollWorld !== 'function') return;
  var el = document.getElementById('contact-world');
  if (!el) return;

  window.mountScrollWorld(el, {
    brand:      { name: 'Awa Sounds', href: 'index.html' },
    diveScroll: 1.6,
    hint:       'scroll to get in touch',
    nav:        false,
    atmosphere: true,

    sections: [
      {
        id:          'awa-contact',
        label:       'Contact',
        still:       'assets/img/gen-hero-chrome.jpg',
        stillMobile: 'assets/img/gen-hero-chrome.jpg',
        clip:        'assets/img/contact-scroll.mp4',
        clipMobile:  'assets/img/contact-scroll.mp4',
        scroll: 1.8, linger: 0.4,
        accent:  '#c9ced6',
        eyebrow: 'Get in Touch',
        title:   'Start the\nconversation.',
        cta: {
          primary:   { label: 'Submit Your Demo', href: '#demo-form' },
          secondary: { label: 'Book the Studio', href: 'studio.html' }
        }
      }
    ],

    connectors:       [],
    connectorsMobile: []
  });
})();
