/* AWA SOUNDS, interactions (no dependencies) */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

  /* Preloader, skip on return visits in the same session; only show on first load */
  const hidePreload = () => { const p = $(".preload"); if (p) p.classList.add("done"); };
  try {
    if (sessionStorage.getItem("awa_visited")) {
      const p = document.querySelector(".preload");
      if (p) { p.style.transition = "none"; p.classList.add("done"); }
    } else {
      sessionStorage.setItem("awa_visited", "1");
      if (document.readyState !== "loading") setTimeout(hidePreload, 400);
      else document.addEventListener("DOMContentLoaded", () => setTimeout(hidePreload, 400));
      setTimeout(hidePreload, 2000);
    }
  } catch(e) {
    if (document.readyState !== "loading") setTimeout(hidePreload, 400);
    else document.addEventListener("DOMContentLoaded", () => setTimeout(hidePreload, 400));
    setTimeout(hidePreload, 2000);
  }

  /* Hover-play videos must not block first paint or the load event */
  $$(".media-video").forEach(v => { v.preload = "none"; });

  /* Nav scroll state */
  const nav = $(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile menu */
  const burger = $(".burger"), links = $(".nav-links");
  if (burger && links) {
    burger.addEventListener("click", () => {
      links.classList.toggle("open");
      burger.classList.toggle("active");
    });
    $$(".nav-links a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
  }

  /* Scroll direction, drives the reversed reveal on the way up */
  let lastY = window.scrollY;
  document.body.classList.add("dir-down");
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (Math.abs(y - lastY) > 4) {
      const up = y < lastY;
      document.body.classList.toggle("dir-up", up);
      document.body.classList.toggle("dir-down", !up);
      lastY = y;
    }
  }, { passive: true });

  /* Reveal on scroll, bidirectional: replays entering, reverses leaving (locked loop) */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => e.target.classList.toggle("in", e.isIntersecting));
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  $$("[data-reveal]").forEach(el => io.observe(el));

  /* Count-up stats */
  const countEls = $$("[data-count]");
  if (countEls.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        const el = e.target, target = parseFloat(el.dataset.count), suffix = el.dataset.suffix || "";
        if (reduce) { el.textContent = target + suffix; return; }
        const dur = 1600, start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    countEls.forEach(el => cio.observe(el));
  }

  /* FAQ accordion */
  $$(".faq-item").forEach(item => {
    const q = $(".faq-q", item), a = $(".faq-a", item);
    q.addEventListener("click", () => {
      const open = item.classList.contains("open");
      $$(".faq-item.open").forEach(o => { o.classList.remove("open"); $(".faq-a", o).style.maxHeight = null; });
      if (!open) { item.classList.add("open"); a.style.maxHeight = a.scrollHeight + "px"; }
    });
  });

  /* Magnetic buttons */
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    $$(".btn").forEach(btn => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.28 - 2}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });

    /* Service spotlight follow */
    $$(".service").forEach(s => {
      s.addEventListener("mousemove", (e) => {
        const r = s.getBoundingClientRect();
        s.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
        s.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
      });
    });

    /* Cursor glow */
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);
    let gx = 0, gy = 0, cx = 0, cy = 0;
    window.addEventListener("mousemove", (e) => { gx = e.clientX; gy = e.clientY; });
    (function loop() {
      cx += (gx - cx) * 0.12; cy += (gy - cy) * 0.12;
      glow.style.left = cx + "px"; glow.style.top = cy + "px";
      requestAnimationFrame(loop);
    })();
  }

  /* Hero parallax */
  if (!reduce) {
    const media = $(".hero-media");
    if (media) window.addEventListener("scroll", () => {
      media.style.transform = `translateY(${window.scrollY * 0.18}px)`;
    }, { passive: true });
  }

  /* Audio toggle, controls hero video sound */
  const toggle = $(".audio-toggle"), vid = $(".hero-media video");
  if (toggle && vid) {
    toggle.classList.add("muted");
    toggle.addEventListener("click", () => {
      vid.muted = !vid.muted;
      toggle.classList.toggle("muted", vid.muted);
      if (!vid.muted) vid.play().catch(() => {});
    });
  }

  /* Demo play buttons, visual feedback only (placeholder for real audio) */
  $$("[data-play]").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      el.classList.toggle("playing");
    });
  });

  /* 3D tilt + glow-follow on cards */
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    $$(".artist, .release, .store-card").forEach(card => {
      const glow = document.createElement("div");
      glow.className = "tilt-glow";
      card.appendChild(glow);
      const MAX = 7;
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * MAX * 2, ry = (px - 0.5) * MAX * 2;
        card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
        glow.style.setProperty("--gx", px * 100 + "%");
        glow.style.setProperty("--gy", py * 100 + "%");
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  /* Store card: cycle 2 video previews on hover */
  $$(".store-card.has-motion").forEach(card => {
    const vid = $(".media-video", card);
    const dots = $$(".previews span", card);
    const srcs = (card.dataset.videos || "").split(",").filter(Boolean);
    let idx = 0, timer = null;
    const show = (i) => {
      idx = i;
      if (vid && srcs[i]) { vid.src = srcs[i]; vid.play().catch(() => {}); }
      dots.forEach((d, di) => d.classList.toggle("on", di === i));
    };
    card.addEventListener("mouseenter", () => {
      if (!srcs.length) return;
      show(0);
      timer = setInterval(() => show((idx + 1) % srcs.length), 3200);
    });
    card.addEventListener("mouseleave", () => {
      clearInterval(timer);
      if (vid) vid.pause();
      dots.forEach((d, di) => d.classList.toggle("on", di === 0));
    });
  });

  /* Artist card: play living-portrait video on hover */
  $$(".artist.has-motion").forEach(card => {
    const vid = $(".media-video", card);
    if (!vid) return;
    card.addEventListener("mouseenter", () => vid.play().catch(() => {}));
    card.addEventListener("mouseleave", () => { vid.pause(); });
  });

  /* Year in footer */
  $$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  /* ── Awa Tools dropdown ─────────────────────────────────────── */
  (function injectAwaTools() {
    const navLinks = $(".nav-links");
    if (!navLinks) return;

    /* Find the Studio / Lyric Studio links and replace with dropdown */
    const allLinks = $$("a", navLinks);
    const studioLink = allLinks.find(a => a.href && a.href.includes("studio.html") && !a.href.includes("lyric"));
    const lyricLink  = allLinks.find(a => a.href && a.href.includes("lyric-studio.html"));

    const wrap = document.createElement("div");
    wrap.className = "awa-tools-wrap";
    wrap.innerHTML = `
      <button class="awa-tools-btn" aria-expanded="false" aria-haspopup="true">
        Awa Tools <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="awa-tools-menu" role="menu">
        <a href="account.html" role="menuitem">
          <span class="atm-icon">&#x25C8;</span>
          <span><b>My Studio</b><small>Profile, posts &amp; Signal</small></span>
        </a>
        <a href="account.html#signal" role="menuitem" class="atm-member-hint">
          <span class="atm-icon"><img class="aw-ico" src="/assets/img/icons/bolt.png" alt="" width="22" height="22"></span>
          <span><b>The Signal</b><small>Your link-in-bio page</small></span>
        </a>
        <a href="lyric-studio.html" role="menuitem">
          <span class="atm-icon"><img class="aw-ico" src="/assets/img/icons/styles.png" alt="" width="22" height="22"></span>
          <span><b>Lyric Studio</b><small>Write to any beat</small></span>
        </a>
        <a href="press-room/index.html" role="menuitem">
          <span class="atm-icon"><img class="aw-ico" src="/assets/img/icons/media.png" alt="" width="22" height="22"></span>
          <span><b>Motion Studio</b><small>Beat-reactive video effects</small></span>
        </a>
        <a href="studio.html" role="menuitem">
          <span class="atm-icon"><img class="aw-ico" src="/assets/img/icons/mic.png" alt="" width="22" height="22"></span>
          <span><b>Recording Studio</b><small>Book a session</small></span>
        </a>
        <div class="atm-coming">
          <span class="atm-icon"><img class="aw-ico" src="/assets/img/icons/sparkle.png" alt="" width="22" height="22"></span>
          <span><b>More tools coming</b><small>Beat builder, mixer &amp; more</small></span>
        </div>
      </div>`;

    /* Insert before the Studio link, remove both old links */
    if (studioLink) { navLinks.insertBefore(wrap, studioLink); studioLink.remove(); }
    else navLinks.appendChild(wrap);
    if (lyricLink) lyricLink.remove();

    const btn  = wrap.querySelector(".awa-tools-btn");
    const menu = wrap.querySelector(".awa-tools-menu");

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", () => { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); });
    menu.addEventListener("click", (e) => e.stopPropagation());

    /* Close on nav link click (mobile) */
    $$("a", menu).forEach(a => a.addEventListener("click", () => {
      menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false");
      if (navLinks.classList.contains("open")) navLinks.classList.remove("open");
    }));

    /* Signal link, go to account page then select Signal tab */
    const sigLink = menu.querySelector('[href="account.html#signal"]');
    if (sigLink) {
      sigLink.addEventListener("click", (e) => {
        e.preventDefault();
        window.location.href = "account.html";
        sessionStorage.setItem("awa_open_tab", "signal");
      });
    }
  })();


  /* Simpler header: fewer links, one "More" menu, clear Insider button */
  (function simplifyNav() {
    const nl = $(".nav-links");
    if (!nl) return;
    const info = {
      "cover-store.html": ["Cover Art", "Release-ready artwork"],
      "vault-drop.html":  ["Vault Drop", "The latest limited drop"],
      "gallery.html":     ["Gallery", "The visual world of Awa"],
      "contact.html":     ["Contact", "Submit a demo or get in touch"]
    };
    const order = Object.keys(info), found = [];
    $$("a", nl).forEach(a => {
      if (a.closest(".awa-tools-wrap")) return;
      const h = (a.getAttribute("href") || "").split("#")[0];
      if (order.includes(h)) { found.push(h); a.remove(); }
      else if (h === "index.html") a.remove();
    });
    if (found.length) {
      const wrap = document.createElement("div");
      wrap.className = "awa-tools-wrap";
      wrap.innerHTML = '<button class="awa-tools-btn" aria-expanded="false" aria-haspopup="true">More <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button><div class="awa-tools-menu" role="menu">' +
        order.filter(h => found.includes(h)).map(h => '<a href="' + h + '" role="menuitem"><span><b>' + info[h][0] + '</b><small>' + info[h][1] + '</small></span></a>').join("") + '</div>';
      nl.appendChild(wrap);
      const btn = wrap.querySelector(".awa-tools-btn"), menu = wrap.querySelector(".awa-tools-menu");
      btn.addEventListener("click", e => {
        e.stopPropagation();
        $$(".awa-tools-menu.open").forEach(x => { if (x !== menu) x.classList.remove("open"); });
        const open = menu.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("click", () => { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); });
      menu.addEventListener("click", e => e.stopPropagation());
      $$("a", menu).forEach(a => a.addEventListener("click", () => { if (nl.classList.contains("open")) nl.classList.remove("open"); }));
    }
    $$(".nav-right .btn-inner").forEach(b => { b.textContent = "Become an Insider"; b.setAttribute("href", "account.html#membership"); });
  })();


  /* Menus: staggered reveal indexes, hover to open on desktop, Esc to close, calm mobile sheet */
  (function menuPolish() {
    const nl = $(".nav-links");
    if (!nl) return;
    const wraps = $$(".awa-tools-wrap", nl);
    const idx = () => {
      $$(".awa-tools-menu").forEach(m => $$("a, .atm-coming", m).forEach((e, i) => e.style.setProperty("--i", i)));
      $$(":scope > a, :scope > .awa-tools-wrap, :scope > .nav-sheet-cta", nl).forEach((e, i) => e.style.setProperty("--i", i));
    };
    if (!$(".nav-sheet-cta", nl)) {
      const cta = document.createElement("a");
      cta.className = "btn btn-primary nav-sheet-cta";
      cta.href = "contact.html";
      cta.textContent = "Submit Demo";
      nl.appendChild(cta);
    }
    idx();
    const fine = window.matchMedia("(hover:hover) and (pointer:fine) and (min-width:721px)");
    wraps.forEach(w => {
      const btn = $(".awa-tools-btn", w), menu = $(".awa-tools-menu", w);
      if (!btn || !menu) return;
      let t = null;
      const open = () => { clearTimeout(t); $$(".awa-tools-menu.open").forEach(x => { if (x !== menu) x.classList.remove("open"); }); menu.classList.add("open"); btn.setAttribute("aria-expanded", "true"); };
      const close = () => { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
      w.addEventListener("mouseenter", () => { if (fine.matches) open(); });
      w.addEventListener("mouseleave", () => { if (fine.matches) { t = setTimeout(close, 150); } });
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { $$(".awa-tools-menu.open").forEach(m => m.classList.remove("open")); nl.classList.remove("open"); document.body.classList.remove("nav-open"); const b = $(".burger"); if (b) b.classList.remove("active"); }
    });
    const burger = $(".burger");
    if (burger) burger.addEventListener("click", () => setTimeout(() => document.body.classList.toggle("nav-open", nl.classList.contains("open")), 0));
    $$("a", nl).forEach(a => a.addEventListener("click", () => document.body.classList.remove("nav-open")));
  })();

  /* Video bands carry one clear next step */
  (function bandLinks() {
    const page = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
    const D = ["Submit your demo", "contact.html"];
    const map = {
      "index": [["Book the studio","studio.html"],["About the label","about.html"],["Hear the releases","releases.html"],["Meet the roster","roster.html"],["Browse cover art","cover-store.html"],["See the Vault Drop","vault-drop.html"],["Meet the roster","roster.html"],D],
      "about": [["Book the studio","studio.html"],["Meet the roster","roster.html"],D],
      "roster": [["Hear the releases","releases.html"],D],
      "releases": [["Meet the artists","roster.html"],["Browse the beats","beat-store.html"]],
      "beat-store": [["Browse the beats","#beat-list"],["See licensing","licensing.html"],["Try Lyric Studio","lyric-studio.html"]],
      "gallery": [["Book the studio","studio.html"],["Browse cover art","cover-store.html"]],
      "contact": [["Book the studio","studio.html"],["Hear the latest releases","releases.html"]],
      "studio": [["Book a session","contact.html"],["Hear the label","releases.html"]]
    };
    const list = map[page];
    if (!list) return;
    const st = document.createElement("style");
    st.textContent = ".svs .svs-cta{position:absolute;left:0;right:0;bottom:20px;text-align:center;z-index:3;pointer-events:none}.svs .svs-cta a{pointer-events:auto;display:inline-block;padding:10px 20px;border:1px solid rgba(255,255,255,.3);border-radius:999px;background:rgba(5,5,8,.6);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font:600 12px/1 'Space Grotesk',sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#e8eaf0;text-decoration:none;transition:border-color .25s,background .25s}.svs .svs-cta a:hover,.svs .svs-cta a:focus-visible{border-color:rgba(255,255,255,.7);background:rgba(20,20,26,.8)}.svs .svs-label{padding-bottom:34px}@media(max-width:640px){.svs{height:200px!important}.svs .svs-cta{bottom:14px}}";
    document.head.appendChild(st);
    $$(".svs").forEach((band, i) => {
      const item = list[Math.min(i, list.length - 1)];
      band.removeAttribute("aria-hidden");
      const v = band.querySelector("video"); if (v) v.setAttribute("aria-hidden", "true");
      const d = document.createElement("div");
      d.className = "svs-cta";
      d.innerHTML = '<a href="' + item[1] + '">' + item[0] + '</a>';
      band.appendChild(d);
    });
  })();

  /* Pause off-screen autoplay ambient videos to save CPU / bandwidth */
  if (!reduce) {
    const ambientVids = $$('.svs video, .svs-wrap video');
    if (ambientVids.length) {
      const aio = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          const v = e.target;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        });
      }, { threshold: 0.05 });
      ambientVids.forEach(v => aio.observe(v));
    }
  }

  /* Cookie consent banner */
  (function() {
    if (localStorage.getItem("cookie_consent")) return;
    const banner = document.createElement("div");
    banner.id = "cookie-banner";
    banner.innerHTML = `
      <p>We use strictly necessary cookies to keep you logged in. <a href="/cookie-policy.html">Cookie Policy</a> &nbsp;&#xB7;&nbsp; <a href="/privacy-policy.html">Privacy Policy</a></p>
      <div class="cookie-btns">
        <button id="cookie-accept" class="btn btn-gold btn-sm">Accept</button>
        <button id="cookie-decline" class="btn btn-ghost btn-sm">Decline</button>
      </div>`;
    document.body.appendChild(banner);
    document.getElementById("cookie-accept").addEventListener("click", () => {
      localStorage.setItem("cookie_consent", "accepted");
      banner.remove();
    });
    document.getElementById("cookie-decline").addEventListener("click", () => {
      localStorage.setItem("cookie_consent", "declined");
      banner.remove();
    });
  })();
})();
