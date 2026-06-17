/* ============================================================
   app.js — López Lera Abogado
   Orchestrates: GSAP + ScrollTrigger, header, drawer, language,
   first-visit loader, reveals, cursor, FAQ, marquee, counters,
   magnetic CTAs, and the signature balance scale.
   No build step. Degrades fully without JS / with reduced motion.
   ============================================================ */
(function () {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  // `?still` forces the instant/no-motion path (QA & static capture aid)
  const STILL = /[?&]still\b/.test(location.search);
  const REDUCED = STILL || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined';
  const gsap = window.gsap;
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  const ST = window.ScrollTrigger;

  root.classList.add('js');
  root.classList.remove('no-js');

  const $ = (s, c = doc) => c.querySelector(s);
  const $$ = (s, c = doc) => Array.from(c.querySelectorAll(s));

  /* ---------------------------------------------------------
     1. HEADER — scrolled state
  --------------------------------------------------------- */
  function header() {
    const el = $('.site-header');
    if (!el) return;
    const onScroll = () => el.setAttribute('data-scrolled', window.scrollY > 12 ? 'true' : 'false');
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------------------------------------------------
     2. MOBILE DRAWER
  --------------------------------------------------------- */
  function drawer() {
    const toggle = $('.nav-toggle');
    const dr = $('.drawer');
    if (!toggle || !dr) return;
    const close = () => { toggle.setAttribute('aria-expanded', 'false'); dr.setAttribute('data-open', 'false'); root.style.overflow = ''; };
    const open = () => { toggle.setAttribute('aria-expanded', 'true'); dr.setAttribute('data-open', 'true'); root.style.overflow = 'hidden'; };
    toggle.addEventListener('click', () => (toggle.getAttribute('aria-expanded') === 'true' ? close() : open()));
    $$('.drawer__link', dr).forEach((a) => a.addEventListener('click', close));
    doc.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  /* ---------------------------------------------------------
     3. LANGUAGE — switcher menu + browser detection redirect
        eu is NEVER auto-selected.
  --------------------------------------------------------- */
  function language() {
    const lang = $('.lang');
    if (lang) {
      const btn = $('.lang__btn', lang);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        lang.setAttribute('data-open', lang.getAttribute('data-open') === 'true' ? 'false' : 'true');
      });
      doc.addEventListener('click', () => lang.setAttribute('data-open', 'false'));
    }

    // auto-detect once per visitor (respect a manual choice if stored)
    try {
      const KEY = 'll_lang_pref';
      const current = root.getAttribute('lang') || 'es';
      const stored = localStorage.getItem(KEY);
      // record clicks as a manual preference
      $$('[data-lang-opt]').forEach((a) => a.addEventListener('click', () => {
        localStorage.setItem(KEY, a.getAttribute('data-lang-opt'));
      }));

      if (sessionStorage.getItem('ll_lang_checked')) return;
      sessionStorage.setItem('ll_lang_checked', '1');
      if (stored) return; // user already chose

      const avail = (window.LL_LANGS || ['es']); // set per-page; ['es','en','fr','eu']
      const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
      // eu must never be auto; map browser → available, fallback es
      let pick = 'es';
      if (nav !== 'eu' && avail.includes(nav)) pick = nav;
      if (pick !== current && window.LL_LANG_BASE) {
        const dest = window.LL_LANG_BASE[pick];
        if (dest) window.location.replace(dest);
      }
    } catch (e) { /* storage blocked — no-op */ }
  }

  /* ---------------------------------------------------------
     4. FIRST-VISIT LOADER (session-scoped)
  --------------------------------------------------------- */
  function loader(done) {
    const el = $('.loader');
    if (!el) { done(); return; }
    const seen = sessionStorage.getItem('ll_seen');
    if (seen || REDUCED || !hasGSAP) {
      el.setAttribute('hidden', '');
      done();
      return;
    }
    sessionStorage.setItem('ll_seen', '1');

    const bar = $('.loader__bar i', el);
    const pct = $('.loader__pct', el);
    const mark = $('.loader__mark', el);
    const name = $('.loader__name', el);

    let finished = false;
    const finish = () => { if (finished) return; finished = true; el.setAttribute('hidden', ''); done(); };

    const tl = gsap.timeline({ onComplete: finish });
    gsap.set([mark, name], { autoAlpha: 0, y: 14 });
    tl.to([mark, name], { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out' })
      .to(bar, {
        scaleX: 1, duration: 1.15, ease: 'power2.inOut',
        onUpdate() { if (pct) pct.textContent = Math.round(this.progress() * 100) + '%'; }
      }, '-=0.25')
      .to(el, { autoAlpha: 0, duration: 0.5, ease: 'power2.inOut' }, '+=0.12');

    // safety: never let the loader trap the page (headless/tab-hidden/anim failure)
    setTimeout(finish, 4000);
  }

  /* ---------------------------------------------------------
     5. SCROLL REVEALS (enhance already-visible content)
  --------------------------------------------------------- */
  function reveals() {
    if (!hasGSAP || REDUCED || !ST) return;

    // grouped batches: elements fade+rise as they enter
    gsap.set('[data-reveal]', { autoAlpha: 0, y: 26 });
    ST.batch('[data-reveal]', {
      start: 'top 88%',
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.09, overwrite: true }),
      once: true
    });

    // staggered children inside [data-reveal-group]
    $$('[data-reveal-group]').forEach((grp) => {
      const kids = $$(':scope > *', grp);
      gsap.set(kids, { autoAlpha: 0, y: 30 });
      ST.create({
        trigger: grp, start: 'top 82%', once: true,
        onEnter: () => gsap.to(kids, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 })
      });
    });

    // line-by-line headings: hero ones animate immediately (above the fold);
    // any others animate on scroll-in.
    $$('[data-reveal-lines]').forEach((h) => {
      const lns = $$('.ln', h);
      gsap.set(lns, { yPercent: 110 });
      if (h.closest('.hero')) {
        gsap.to(lns, { yPercent: 0, duration: 1, ease: 'power4.out', stagger: 0.1, delay: 0.15 });
      } else {
        ST.create({ trigger: h, start: 'top 92%', once: true,
          onEnter: () => gsap.to(lns, { yPercent: 0, duration: 1, ease: 'power4.out', stagger: 0.1 }) });
      }
    });

    // hero content (eyebrow, lede, CTA) — immediate intro, not scroll-gated
    const heroBits = $$('.hero__eyebrow, .hero__lede, .hero__cta, .hero__meta');
    if (heroBits.length) {
      gsap.from(heroBits, { autoAlpha: 0, y: 20, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.45 });
    }

    // FAILSAFE — anything still hidden a moment later (tab hidden, ST didn't
    // fire, headless render, ticker stalled) is force-shown so nothing ships
    // blank. Runs unconditionally on a timer, plus on load + visibility.
    const failsafe = () => {
      $$('[data-reveal], [data-reveal-group] > *').forEach((el) => {
        if (parseFloat(getComputedStyle(el).opacity) < 0.05) gsap.set(el, { autoAlpha: 1, y: 0 });
      });
      $$('[data-reveal-lines] .ln').forEach((el) => {
        if (gsap.getProperty(el, 'yPercent') > 1) gsap.set(el, { yPercent: 0 });
      });
    };
    setTimeout(failsafe, 2600);
    window.addEventListener('load', () => setTimeout(failsafe, 800));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) failsafe(); });
  }

  /* ---------------------------------------------------------
     6. PARALLAX on [data-parallax] (subtle, scrubbed)
  --------------------------------------------------------- */
  function parallax() {
    if (!hasGSAP || REDUCED || !ST) return;
    $$('[data-parallax]').forEach((el) => {
      const amt = parseFloat(el.getAttribute('data-parallax')) || 12;
      gsap.fromTo(el, { yPercent: -amt }, {
        yPercent: amt, ease: 'none',
        scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }

  /* ---------------------------------------------------------
     7. COUNTERS (stat numbers)
  --------------------------------------------------------- */
  function counters() {
    const els = $$('[data-count]');
    if (!els.length) return;
    els.forEach((el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const dec = el.getAttribute('data-dec') ? parseInt(el.getAttribute('data-dec')) : 0;
      if (REDUCED || !hasGSAP || !ST) { el.textContent = target.toLocaleString('es-ES', { minimumFractionDigits: dec }) + suffix; return; }
      const obj = { v: 0 };
      ST.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.to(obj, {
          v: target, duration: 1.6, ease: 'power2.out',
          onUpdate() { el.textContent = obj.v.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix; }
        })
      });
    });
  }

  /* ---------------------------------------------------------
     8. MARQUEE (infinite, paused on reduced motion)
  --------------------------------------------------------- */
  function marquee() {
    const track = $('.marquee__track');
    if (!track) return;
    if (REDUCED || !hasGSAP) return;
    // duplicate content for seamless loop
    track.innerHTML += track.innerHTML;
    const total = track.scrollWidth / 2;
    gsap.to(track, { x: -total, duration: total / 60, ease: 'none', repeat: -1 });
  }

  /* ---------------------------------------------------------
     9. FAQ ACCORDION (grid-rows height-safe)
  --------------------------------------------------------- */
  function faq() {
    $$('.faq__item').forEach((item) => {
      const q = $('.faq__q', item);
      const a = $('.faq__a', item);
      const inner = $('.faq__a-inner', item);
      q.addEventListener('click', () => {
        const open = item.getAttribute('data-open') === 'true';
        item.setAttribute('data-open', open ? 'false' : 'true');
        q.setAttribute('aria-expanded', open ? 'false' : 'true');
        if (REDUCED || !hasGSAP) { a.style.height = open ? '0px' : 'auto'; return; }
        gsap.to(a, { height: open ? 0 : inner.offsetHeight, duration: 0.45, ease: 'power3.inOut',
          onComplete() { if (!open) a.style.height = 'auto'; } });
      });
    });
  }

  /* ---------------------------------------------------------
     10. MAGNETIC CTAs + custom cursor (pointer + motion only)
  --------------------------------------------------------- */
  function magnetic() {
    if (REDUCED || !hasGSAP || window.matchMedia('(pointer: coarse)').matches) return;
    $$('[data-magnetic]').forEach((el) => {
      const strength = parseFloat(el.getAttribute('data-magnetic')) || 0.3;
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * strength);
        yTo((e.clientY - (r.top + r.height / 2)) * strength);
      });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  function cursor() {
    if (REDUCED || !hasGSAP || window.matchMedia('(pointer: coarse)').matches) return;
    const ring = doc.createElement('div'); ring.className = 'cursor';
    const dot = doc.createElement('div'); dot.className = 'cursor-dot';
    doc.body.append(ring, dot);
    const rx = gsap.quickTo(ring, 'x', { duration: 0.4, ease: 'power3' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.4, ease: 'power3' });
    const dx = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' });
    window.addEventListener('pointermove', (e) => { rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); });
    $$('a, button, [data-magnetic], .faq__q, input, textarea, .practice__item').forEach((el) => {
      el.addEventListener('pointerenter', () => ring.classList.add('is-hover'));
      el.addEventListener('pointerleave', () => ring.classList.remove('is-hover'));
    });
  }

  /* ---------------------------------------------------------
     11. THE BALANCE SCALE — hero + scroll "weighing"
  --------------------------------------------------------- */
  function scale() {
    const host = $('.scale-host');
    if (!host || !window.LLScale) return;
    const inst = window.LLScale.init(host, hasGSAP ? gsap : null);
    if (!inst || REDUCED || !hasGSAP || !ST) return;

    // hero intro: gentle settle (fromTo so the end state is explicit & safe)
    gsap.fromTo(host, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 1.1, ease: 'power3.out', delay: 0.55 });
    setTimeout(() => gsap.set(host, { autoAlpha: 1, scale: 1 }), 2600);

    // weigh sides as the "argument" section scrolls past
    $$('[data-weigh]').forEach((el) => {
      const side = parseFloat(el.getAttribute('data-weigh')); // -1 | 1
      ST.create({
        trigger: el, start: 'top 70%',
        onEnter: () => inst.weigh(side),
        onEnterBack: () => inst.weigh(side)
      });
    });
  }

  /* ---------------------------------------------------------
     12. FOOTER YEAR + smooth in-page anchors
  --------------------------------------------------------- */
  function misc() {
    $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
  }

  /* ---------------------------------------------------------
     BOOT
  --------------------------------------------------------- */
  function boot() {
    header();
    drawer();
    language();
    misc();
    // loader gates the reveal/scale boot so first paint is clean
    loader(() => {
      reveals();
      parallax();
      counters();
      marquee();
      faq();
      magnetic();
      cursor();
      scale();
      if (ST) ST.refresh();
    });
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();

  // recalc after full load (images/fonts)
  window.addEventListener('load', () => { if (ST) ST.refresh(); });
})();
