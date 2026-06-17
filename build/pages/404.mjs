import { ICON, SITE } from '../partials.mjs';

export const notFound = {
  id: '404',
  path: '404.html',
  altPath: '404.html',
  title: 'Página no encontrada (404) | López Lera Abogado',
  description: 'La página que buscas no existe o ha cambiado de dirección. Vuelve al inicio o explora las áreas de práctica.',
  keywords: '',
  body: `
<main id="main">
  <section class="hero" style="min-height:90vh" aria-label="Error 404">
    <div class="hero__bg" aria-hidden="true">
      <div class="hero__bg-media">
        <img src="assets/img/photos/justice-02-DZpc4UY8ZtY.webp" width="1600" height="1067" alt="" decoding="async">
      </div>
    </div>
    <div class="wrap" style="position:relative;z-index:1;text-align:center;max-width:46rem">
      <p class="label label--center">Error 404</p>
      <p class="tnum" style="font-family:var(--font-display);font-weight:700;font-size:clamp(5rem,10rem,12rem);line-height:.9;color:var(--ink);letter-spacing:-.04em;margin:1rem 0">404</p>
      <h1 style="font-size:var(--fs-700);margin-bottom:1rem">La balanza no encuentra esta página.</h1>
      <p class="lead" style="margin-bottom:2rem;margin-inline:auto;max-width:38rem">Puede que el enlace haya cambiado o que la dirección no sea correcta. Te ayudo a volver al camino.</p>
      <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">
        <a class="btn btn--lg" href="index.html" data-magnetic="0.3">Volver al inicio ${ICON.arrow}</a>
        <a class="btn btn--ghost btn--lg" href="contacto.html">Contactar</a>
      </div>
      <nav aria-label="Enlaces útiles" style="margin-top:2.5rem;display:flex;gap:1.4rem;flex-wrap:wrap;justify-content:center">
        <a class="tlink" href="areas.html"><span class="tlink__line">Áreas de práctica</span></a>
        <a class="tlink" href="sobre-mi.html"><span class="tlink__line">Sobre mí</span></a>
        <a class="tlink" href="casos.html"><span class="tlink__line">Casos &amp; resultados</span></a>
      </nav>
    </div>
  </section>
</main>
<script>
/* Soft redirect for clearly-mistyped deep paths -> home, after a grace period.
   Keeps the 404 visible (good UX) but never strands the visitor. */
(function(){
  try{
    var p = location.pathname;
    // only auto-redirect if it's not already an .html we ship
    if(!/\\.(html?)$/.test(p) && p !== '/' ){
      // no-op: GitHub Pages already served 404.html; we just stay here.
    }
  }catch(e){}
})();
</script>`,
};
