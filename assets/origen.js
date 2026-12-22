/* Quien llega a un proyecto desde el sitio de una vacante vuelve a ese sitio, nunca a la portada. */
(function () {
  try {
    const K = 'fgg-origin', OK = { dir_sol_ti: '/dir_sol_ti/', 'transformacion-digital': '/transformacion-digital/' };
    const q = new URLSearchParams(location.search).get('from');
    let o = sessionStorage.getItem(K);
    const ref = document.referrer ? new URL(document.referrer) : null, propio = ref && ref.origin === location.origin;
    const sitio = propio && Object.keys(OK).find(k => ref.pathname.startsWith(OK[k]));
    if (q && OK[q]) o = q; else if (sitio) o = sitio;
    else if (propio && (ref.pathname === '/' || ref.pathname === '/index.html')) { o = null; sessionStorage.removeItem(K); }
    if (!o || !OK[o]) return;
    sessionStorage.setItem(K, o);
    document.querySelectorAll('a[href="/"]').forEach(a => a.setAttribute('href', OK[o]));
    document.querySelectorAll('a[href^="/#"]').forEach(a => a.remove());
  } catch (e) {}
})();
