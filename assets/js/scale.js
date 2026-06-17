/* ============================================================
   scale.js — the signature interactive justice balance (SVG)
   A physics-feeling beam: tilts toward the cursor, settles with
   inertia; on scroll it "weighs" two sides and levels out.
   Renders static & level under prefers-reduced-motion.
   ============================================================ */
(function () {
  'use strict';

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Build the detailed scale SVG into a host element.
  function buildSVG() {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 400');
    svg.setAttribute('class', 'scale-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Balanza de la justicia en equilibrio');
    svg.innerHTML = `
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3a3a3e"/>
          <stop offset="0.5" stop-color="#202023"/>
          <stop offset="1" stop-color="#0e0e10"/>
        </linearGradient>
        <radialGradient id="halo" cx="0.5" cy="0.42" r="0.62">
          <stop offset="0" stop-color="#8a2426" stop-opacity="0.16"/>
          <stop offset="1" stop-color="#8a2426" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <circle class="scale-halo" cx="200" cy="172" r="180" fill="url(#halo)"/>

      <!-- base -->
      <g class="scale-base" fill="url(#metal)">
        <path d="M150 330 H250 a8 8 0 0 1 0 16 H150 a8 8 0 0 1 0-16 Z"/>
        <rect x="184" y="300" width="32" height="34" rx="4"/>
        <ellipse cx="200" cy="300" rx="34" ry="8" opacity="0.85"/>
      </g>

      <!-- column -->
      <rect class="scale-col" x="195" y="92" width="10" height="214" rx="5" fill="url(#metal)"/>
      <!-- decorative knobs -->
      <circle cx="200" cy="250" r="7" fill="url(#metal)"/>
      <!-- finial -->
      <circle class="scale-finial" cx="200" cy="84" r="12" fill="url(#metal)"/>
      <circle cx="200" cy="84" r="4.5" fill="#8a2426"/>

      <!-- pivot -->
      <circle class="scale-pivot" cx="200" cy="100" r="6" fill="#0e0e10"/>

      <!-- BEAM GROUP (rotates around pivot 200,100) -->
      <g class="scale-beam-group">
        <rect class="scale-beam" x="60" y="95" width="280" height="10" rx="5" fill="url(#metal)"/>
        <circle cx="64" cy="100" r="6" fill="url(#metal)"/>
        <circle cx="336" cy="100" r="6" fill="url(#metal)"/>

        <!-- LEFT pan assembly, hangs from (64,100) -->
        <g class="scale-pan scale-pan--l">
          <line x1="64" y1="100" x2="34" y2="178" stroke="#26262a" stroke-width="2.2"/>
          <line x1="64" y1="100" x2="94" y2="178" stroke="#26262a" stroke-width="2.2"/>
          <path d="M20 178 a44 18 0 0 0 88 0 Z" fill="url(#metal)"/>
          <ellipse cx="64" cy="178" rx="44" ry="9" fill="#34343a"/>
        </g>

        <!-- RIGHT pan assembly, hangs from (336,100) -->
        <g class="scale-pan scale-pan--r">
          <line x1="336" y1="100" x2="306" y2="178" stroke="#26262a" stroke-width="2.2"/>
          <line x1="336" y1="100" x2="366" y2="178" stroke="#26262a" stroke-width="2.2"/>
          <path d="M292 178 a44 18 0 0 0 88 0 Z" fill="url(#metal)"/>
          <ellipse cx="336" cy="178" rx="44" ry="9" fill="#34343a"/>
        </g>
      </g>
    `;
    return svg;
  }

  function init(host, gsap) {
    if (!host) return null;
    const svg = buildSVG();
    host.appendChild(svg);

    const beam = svg.querySelector('.scale-beam-group');
    const panL = svg.querySelector('.scale-pan--l');
    const panR = svg.querySelector('.scale-pan--r');
    const halo = svg.querySelector('.scale-halo');

    // set rotation origin at the pivot in the SVG's own coordinate space
    gsap.set(beam, { svgOrigin: '200 100' });

    if (REDUCED || !gsap) {
      // static, perfectly level
      return { tilt() {}, weigh() {}, settle() {} };
    }

    // pans each pivot at their own hanger so they hang level; set origins once
    gsap.set(panL, { svgOrigin: '64 100' });
    gsap.set(panR, { svgOrigin: '336 100' });

    let pointerActive = false;

    // Tilt the beam to r°, counter-rotating each pan so it stays hanging level.
    function apply(r) {
      r = Math.max(-9, Math.min(9, r));
      gsap.to(beam, { rotation: r, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(panL, { rotation: -r, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(panR, { rotation: -r, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
    }

    // idle breathing sway
    const idle = gsap.to({}, {
      duration: 4.5, repeat: -1, ease: 'sine.inOut',
      onUpdate() {
        if (pointerActive) return;
        const t = idle.progress() * Math.PI * 2;
        apply(Math.sin(t) * 1.6);
      }
    });

    // cursor influence
    function onMove(e) {
      const rect = svg.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);  // -1..1
      pointerActive = true;
      apply(dx * 8);
    }
    function onLeave() { pointerActive = false; apply(0); }

    const area = host.closest('section') || host;
    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerleave', onLeave);

    return {
      svg,
      // weigh the two sides toward `side` (-1 left heavy, +1 right heavy) then level
      weigh(side) {
        pointerActive = true;
        apply(side * 7);
        gsap.delayedCall(0.9, () => { apply(0); pointerActive = false; });
      },
      level() { pointerActive = true; apply(0); },
      halo,
      destroy() {
        area.removeEventListener('pointermove', onMove);
        area.removeEventListener('pointerleave', onLeave);
        idle.kill();
      }
    };
  }

  window.LLScale = { init, buildSVG };
})();
