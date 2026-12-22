/* Lógica compartida: idioma, rutas, buscador de proyectos, ficha, vista rápida y chat guiado. */
(function () {
  const D = window.DATOS, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  /* data-fija: el idioma lo da la ruta (/…/ o /…/en/) y no la preferencia guardada */
  const raiz = document.documentElement, fija = 'fija' in raiz.dataset;
  let lang = fija ? raiz.lang : 'es';
  if (fija) { try { localStorage.setItem('fgg-lang', lang); } catch (e) {} } else try { lang = localStorage.getItem('fgg-lang') || (/^en/i.test(navigator.language) ? 'en' : 'es'); } catch (e) {}
  const T = p => Array.isArray(p) ? p[lang === 'en' ? 1 : 0] : p;
  const X = (es, en) => lang === 'en' ? en : es;
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  /* Google Analytics: mide si gtag existe en la página publicada */
  const track = (n, p) => { try { if (window.gtag) window.gtag('event', n, p || {}); } catch (e) {} };
  const f = { q: '', tec: '', sec: '', res: '' };
  let view = null, tema;

  const arrow = '<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  const btn = (txt, attrs, cls) => `<a class="btn ${cls || ''}" ${attrs}><i>${arrow}</i><span>${txt}</span></a>`;
  const chatBtn = (txt, cls) => `<button type="button" class="btn ${cls || ''}" data-chat><i>${arrow}</i><span>${txt}</span></button>`;

  /* Gráfica propia de cada proyecto, dibujada con sus datos */
  function viz(id) {
    if (id === 'netsuite-mcp') return `<div class="viz bars" role="img" aria-label="${X('Tiempo por reporte: antes 3.0 horas, después 0.9 horas', 'Time per report: 3.0 hours before, 0.9 hours after')}">
      <p>${X('Horas por reporte', 'Hours per report')}</p><div><span>${X('Antes', 'Before')}</span><b style="width:100%">3.0</b></div><div><span>${X('Después', 'After')}</span><b class="on" style="width:30%">0.9</b></div></div>`;
    if (id === 'erp-app') return `<div class="viz bars" role="img" aria-label="${X('Tiempos de proceso al 40% e incidentes al 50% del nivel inicial', 'Process times at 40% and incidents at 50% of the starting level')}">
      <p>${X('Frente al nivel inicial (100%)', 'Against the starting level (100%)')}</p><div><span>${X('Tiempos', 'Times')}</span><u><b class="on" style="width:40%">40%</b></u></div><div><span>${X('Incidentes', 'Incidents')}</span><u><b class="on" style="width:50%">50%</b></u></div></div>`;
    if (id === 'drp') {
      let n = '';
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 9, x = 160 + 118 * Math.cos(a), y = 104 + 78 * Math.sin(a);
        n += `<path d="M160 104 ${x.toFixed(1)} ${y.toFixed(1)}" stroke="currentColor" stroke-dasharray="3 5" opacity=".5"/><circle class="on" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15"/><text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}">${i + 1}</text>`; }
      return `<svg class="viz net" viewBox="0 0 320 208" role="img" aria-label="${X('Nueve unidades siguen operando aunque el ERP central no responda', 'Nine units keep operating even if the central ERP does not respond')}">${n}<rect x="122" y="84" width="76" height="40" rx="6"/><text class="c" x="160" y="109">${X('ERP caído', 'ERP down')}</text></svg>`;
    }
    const doc = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect class="d" width="34" height="44" rx="3"/><path d="M7 12h20M7 20h20M7 28h12" stroke="currentColor" stroke-width="2"/></g>`;
    return `<svg class="viz docs" viewBox="0 0 320 208" role="img" aria-label="${X('Documentos dispersos que pasan a un repositorio único', 'Scattered documents moving into a single repository')}">${doc(18, 26, -14)}${doc(66, 78, 9)}${doc(22, 128, 6)}${doc(84, 18, 16)}${doc(92, 142, -12)}<path d="M146 104h38m-10-9 10 9-10 9" fill="none" stroke="currentColor" stroke-width="3"/><path class="on" d="M200 62h36l10 12h56v80a6 6 0 0 1-6 6h-90a6 6 0 0 1-6-6z"/><path d="M216 96h70M216 112h70M216 128h44" stroke="var(--vink)" stroke-width="3"/></svg>`;
  }

  const kpis = p => `<dl class="kp">${p.k.map(k => `<div><dt>${esc(k[0])}</dt><dd>${T(k[1])}</dd></div>`).join('')}</dl>`;
  const card = p => `<li class="pcard c-${p.color}"><div class="pfig"><b>${T(p.n)}</b><span>${T(p.nl)}</span></div>
    <div class="ptxt"><p class="pcat">${T(p.c)} <em>${T(p.est)}</em></p><h3><a href="#proyecto-${p.id}">${T(p.t)}</a></h3>
    <p><strong>${X('Reto.', 'Challenge.')}</strong> ${T(p.reto)}</p><p><strong>${X('Solución.', 'Solution.')}</strong> ${T(p.sol)}</p>${p.rec ? `<p class="rec">${T(p.rec)}</p>` : ''}
    <div class="pact"><button type="button" class="quick" data-quick="${p.id}">${X('Vista rápida', 'Quick view')}</button><a href="#proyecto-${p.id}">${X('Ficha completa', 'Full profile')}</a></div></div></li>`;

  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const label = (g, v) => T(D.filtros[g][1][v]);
  function hits() {
    const words = norm(f.q).split(/\s+/).filter(Boolean);
    return D.proyectos.filter(p => {
      const txt = norm([p.t, p.c, p.nl, p.reto, p.sol].map(T).join(' ') + ' ' + p.k.map(k => k[0] + ' ' + T(k[1])).join(' ') + ' ' + ['tec', 'sec', 'res'].map(g => p[g].map(v => label(g, v)).join(' ')).join(' '));
      return words.every(w => w.length < 4 ? new RegExp('(^|[^a-z0-9])' + w.replace(/[^a-z0-9]/g, '.') ).test(txt) : txt.includes(w)) && ['tec', 'sec', 'res'].every(g => !f[g] || p[g].includes(f[g]));
    });
  }
  function drawList() {
    const h = hits(), l = $('#plist'); if (!l) return;
    l.innerHTML = h.map(card).join('') || `<li class="none"><p>${X('Ningún proyecto coincide con esa búsqueda.', 'No project matches that search.')}</p></li>`;
    $('#pcount').textContent = h.length === 1 ? X('1 proyecto', '1 project') : h.length + X(' proyectos', ' projects');
    $('#pclear').hidden = !(f.q || f.tec || f.sec || f.res);
    $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', f[b.dataset.f] === b.dataset.v));
  }
  const zone = () => `<div class="zhead"><h1 tabindex="-1">${X('Proyectos', 'Projects')}</h1><p>${X('Qué problema había, qué hice y qué cambió. Busca o filtra; la lista responde al instante.', 'The problem, what I did and what changed. Search or filter; the list responds instantly.')}</p></div>
    <div class="zone"><form class="pfil" role="search" onsubmit="return false"><label for="pq">${X('Buscar', 'Search')}</label><input id="pq" type="search" autocomplete="off" placeholder="${X('NetSuite, continuidad, legal…', 'NetSuite, continuity, legal…')}" value="${esc(f.q)}">
    ${Object.keys(D.filtros).map(g => `<fieldset><legend>${T(D.filtros[g][0])}</legend>${Object.keys(D.filtros[g][1]).map(v => `<button type="button" class="chip" data-f="${g}" data-v="${v}">${label(g, v)}</button>`).join('')}</fieldset>`).join('')}
    <p class="pstat"><span id="pcount" role="status"></span> <button type="button" id="pclear">${X('Quitar filtros', 'Clear filters')}</button></p></form><ul id="plist"></ul></div>`;

  function sheet(p) {
    const i = D.proyectos.indexOf(p), nx = D.proyectos[(i + 1) % D.proyectos.length];
    return `<article class="sheet c-${p.color}"><a class="back" href="#proyectos">← ${X('Todos los proyectos', 'All projects')}</a>
      <header><div><p class="pcat">${T(p.c)} <em>${T(p.est)}</em></p><h1 tabindex="-1">${T(p.t)}</h1><p class="big"><b>${T(p.n)}</b> <span>${T(p.nl)}</span></p></div><div class="stage">${viz(p.id)}</div></header>
      <div class="cols"><section><h2>${X('Reto', 'Challenge')}</h2><p>${T(p.reto)}</p></section><section><h2>${X('Solución', 'Solution')}</h2><p>${T(p.sol)}</p></section></div>${p.rec ? `<p class="rec">${T(p.rec)}</p>` : ''}
      <h2>${X('Resultados y datos clave', 'Results and key facts')}</h2>${kpis(p)}
      <p class="tags">${['tec', 'sec', 'res'].map(g => p[g].map(v => `<span>${label(g, v)}</span>`).join('')).join('')}</p>
      <div class="acts">${btn(X('Abrir el caso interactivo', 'Open the interactive case'), `href="/proyectos/${p.url}/${lang === 'en' ? 'en/' : ''}" target="_blank" rel="noopener" data-t="caso_${p.id}"`)}${chatBtn(X('Preguntar por este proyecto', 'Ask about this project'), 'alt')}</div>
      <a class="next" href="#proyecto-${nx.id}"><span>${X('Siguiente proyecto', 'Next project')}</span><b>${T(nx.t)}</b></a></article>`;
  }

  /* Vista rápida */
  const dlg = document.createElement('dialog'); dlg.className = 'qv'; document.body.append(dlg);
  function quick(id) {
    const p = D.proyectos.find(x => x.id === id); track('proyecto_vista_rapida', { proyecto: id });
    dlg.className = 'qv c-' + p.color; dlg.setAttribute('aria-label', T(p.t));
    dlg.innerHTML = `<button type="button" class="x" data-close aria-label="${X('Cerrar', 'Close')}">×</button><div class="stage">${viz(id)}</div><div class="qb"><p class="pcat">${T(p.c)} <em>${T(p.est)}</em></p><h2>${T(p.t)}</h2><p>${T(p.sol)}</p>${kpis(p)}${btn(X('Ver ficha completa', 'See full profile'), `href="#proyecto-${id}"`)}</div>`;
    dlg.showModal();
  }
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close],a')) dlg.close(); });

  /* Chat guiado: motivo → nombre y empresa → canal. Nada se envía ni se guarda aquí. */
  const chat = document.createElement('section'); chat.className = 'chat'; chat.hidden = true; chat.id = 'chat'; chat.setAttribute('role', 'dialog');
  const fab = document.createElement('button'); fab.type = 'button'; fab.className = 'fab'; fab.dataset.chat = ''; fab.setAttribute('aria-controls', 'chat');
  document.body.append(chat, fab);
  let c = {}, last = null;
  const motivos = () => [
    ['entrevista', X('Agendar una entrevista', 'Schedule an interview'), X('me gustaría agendar una entrevista contigo', 'I would like to schedule an interview with you')],
    ['vacante', X('Hablar de una vacante', 'Discuss an opening'), X('me gustaría platicarte de una vacante', 'I would like to discuss an opening with you')],
    ['proyecto', X('Consultar un proyecto', 'Talk about a project'), X('me gustaría conversar sobre un proyecto', 'I would like to talk about a project')],
    ['experiencia', X('Conocer tu experiencia', 'Learn about your experience'), X('me gustaría conocer más de tu experiencia', 'I would like to learn more about your experience')]];
  const say = (who, html) => { const d = document.createElement('div'); d.className = 'm ' + who; d.innerHTML = html; $('.log', chat).append(d); return d; };
  const down = d => { const l = $('.log', chat); l.scrollTop = d ? Math.max(0, d.offsetTop - l.offsetTop - 12) : l.scrollHeight; };
  const step = n => { $('.stp', chat).textContent = X('Paso ', 'Step ') + n + X(' de 3', ' of 3'); };
  function start() {
    c = {};
    chat.setAttribute('aria-label', X('Hablemos', 'Let’s talk'));
    chat.innerHTML = `<header><div><b>${X('Hablemos', 'Let’s talk')}</b><span class="stp"></span></div><button type="button" class="x" data-chatx aria-label="${X('Cerrar', 'Close')}">×</button></header><div class="log" aria-live="polite" tabindex="0"></div><p class="note">${X('Asistente guiado. No envía ni guarda nada: tú mandas el mensaje.', 'Guided assistant. It sends and stores nothing: you send the message.')}</p>`;
    step(1); say('bot', X('Hola, te ayudo a contactar a Fernando. ¿Qué necesitas?', 'Hi, I’ll help you reach Fernando. What do you need?'));
    say('opts', motivos().map((m, i) => `<button type="button" data-mot="${i}">${m[1]}</button>`).join('') + `<button type="button" class="q" data-faqs>${X('Tengo una pregunta', 'I have a question')}</button>`);
  }
  function pick(i) {
    const m = motivos()[i]; c.m = m; track('chat_motivo', { motivo: m[0] }); $$('.opts', chat).forEach(o => o.remove());
    say('me', m[1]); step(2);
    const b = say('bot', X('¿Con quién hablo? Los dos datos son opcionales.', 'Who am I talking to? Both fields are optional.'));
    say('frm', `<form id="cform"><label for="cn">${X('Nombre', 'Name')}</label><input id="cn" autocomplete="name" maxlength="80"><label for="ce">${X('Empresa', 'Company')}</label><input id="ce" autocomplete="organization" maxlength="80"><button type="submit">${X('Continuar', 'Continue')}</button></form>`);
    down(); $('#cn').focus({ preventScroll: true });
  }
  function channel() {
    const n = $('#cn').value.trim(), e = $('#ce').value.trim(); $('.frm', chat).remove();
    say('me', esc([n, e].filter(Boolean).join(', ') || X('Prefiero no decirlo', 'I’d rather not say'))); step(3);
    const who = n ? X(`soy ${n}${e ? ' de ' + e : ''}. `, `I’m ${n}${e ? ' from ' + e : ''}. `) : e ? X(`te escribo de ${e}. `, `I’m writing from ${e}. `) : '';
    const vi = X('vi tu sitio web y ', 'I saw your website and ');
    const msg = X('Hola, Fernando: ', 'Hi Fernando, ') + who + (who && lang === 'es' ? 'V' + vi.slice(1) : vi) + c.m[2] + '.';
    const b = say('bot', X('Tu mensaje está listo. Puedes editarlo y elegir por dónde mandarlo.', 'Your message is ready. Edit it if you like and choose where to send it.'));
    say('out', `<label for="cmsg">${X('Mensaje', 'Message')}</label><textarea id="cmsg" rows="4">${esc(msg)}</textarea>
      <a data-ch="whatsapp" target="_blank" rel="noopener"><b>WhatsApp</b><span>${D.contacto.tel}</span></a>
      <a data-ch="correo"><b>${X('Correo', 'Email')}</b><span>${D.contacto.mail}</span></a>
      <a data-ch="linkedin" target="_blank" rel="noopener" href="${D.contacto.li}"><b>LinkedIn</b><span>${X('Copia el mensaje y abre mi perfil', 'Copies the message and opens my profile')}</span></a>
      <p id="cok" role="status"></p><button type="button" class="again" data-again>${X('Empezar de nuevo', 'Start over')}</button>`);
    links(); $('#cmsg').addEventListener('input', links); down(b); 
  }
  function links() {
    const m = encodeURIComponent($('#cmsg').value);
    $('[data-ch=whatsapp]', chat).href = 'https://wa.me/' + D.contacto.wa + '?text=' + m;
    $('[data-ch=correo]', chat).href = 'mailto:' + D.contacto.mail + '?subject=' + encodeURIComponent(c.m[1]) + '&body=' + m;
  }
  function faqs() { $$('.opts', chat).forEach(o => o.remove());
    say('opts', D.faq.map((q, i) => `<button type="button" data-q="${i}">${T(q[0])}</button>`).join('')); down(); }
  function answer(i) {
    $$('.opts', chat).forEach(o => o.remove()); const d = say('me', T(D.faq[i][0])); say('bot', T(D.faq[i][1])); track('chat_pregunta', { n: i });
    say('opts', `<button type="button" class="q" data-faqs>${X('Otra pregunta', 'Another question')}</button>` + motivos().slice(0, 2).map((m, j) => `<button type="button" data-mot="${j}">${m[1]}</button>`).join('')); down(d);
  }
  function openChat(from) { last = from; chat.hidden = false; document.body.classList.add('chatting'); fab.setAttribute('aria-expanded', 'true'); track('chat_abrir'); if (!chat.innerHTML) start(); const b = $('.opts button,.frm input,textarea', chat); if (b) b.focus({ preventScroll: true }); }
  function closeChat() { chat.hidden = true; document.body.classList.remove('chatting'); fab.setAttribute('aria-expanded', 'false'); if (last && last.isConnected) last.focus({ preventScroll: true }); }

  /* Rutas: #proyectos, #proyecto-id y secciones de la portada */
  function route(first) {
    if (tema.solo) return;
    const h = location.hash.slice(1), p = h.startsWith('proyecto-') && D.proyectos.find(x => 'proyecto-' + x.id === h);
    const v = p ? h : tema.zona || h === 'proyectos' ? 'zona' : 'home', main = $('#main');
    if (v !== view) {
      view = v; document.body.dataset.view = p ? 'ficha' : v;
      main.innerHTML = p ? sheet(p) : v === 'zona' ? zone() : tema.home();
      if (v === 'zona') drawList(); if (v === 'home' && tema.ready) tema.ready();
      if (p) track('proyecto_ficha', { proyecto: p.id });
      if (v !== 'home') { scrollTo(0, 0); if (first !== true) $('h1', main).focus({ preventScroll: true }); return; }
      if (!h) return scrollTo(0, 0);
    }
    const el = h && document.getElementById(h); if (el) el.scrollIntoView(); else if (first !== true && v === 'home') scrollTo(0, 0);
  }
  function draw() {
    raiz.lang = lang; if (!fija) document.title = X('Fernando Gómez Guerrero — Director / Gerente Senior de TI LATAM', 'Fernando Gómez Guerrero — IT Director / Senior IT Manager, LATAM'); $('#nav').innerHTML = tema.nav(); $('#foot').innerHTML = tema.foot();
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    fab.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>${X('Hablemos', 'Let’s talk')}</span>`;
    chat.innerHTML = ''; if (!chat.hidden) start();
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('button,a'); if (!t) return; const d = t.dataset;
    if (d.lang && fija) { if (d.lang !== lang) { track('idioma', { idioma: d.lang }); location.href = new URL($(`link[hreflang=${d.lang}]`).href).pathname + location.hash; } }
    else if (d.lang) { if (d.lang !== lang) { const y = scrollY; lang = d.lang; try { localStorage.setItem('fgg-lang', lang); } catch (x) {} track('idioma', { idioma: lang }); draw(); view = null; const main = $('#main'), h = location.hash; route(true); scrollTo({ top: y, behavior: 'instant' }); $(`[data-lang=${lang}]`).focus({ preventScroll: true }); } }
    else if ('chat' in d) chat.hidden ? openChat(t) : closeChat();
    else if ('chatx' in d) closeChat();
    else if (d.mot) pick(+d.mot); else if ('faqs' in d) faqs(); else if (d.q) answer(+d.q);
    else if ('again' in d) { start(); $('.opts button', chat).focus(); }
    else if (d.ch) { track('contacto', { canal: d.ch }); if (d.ch === 'linkedin') navigator.clipboard && navigator.clipboard.writeText($('#cmsg').value).then(() => { $('#cok').textContent = X('Mensaje copiado. Pégalo en LinkedIn.', 'Message copied. Paste it on LinkedIn.'); }, () => {}); }
    else if (d.quick) quick(d.quick);
    else if (d.f) { f[d.f] = f[d.f] === d.v ? '' : d.v; track('filtro', { tipo: d.f, valor: d.v }); drawList(); }
    else if (t.id === 'pclear') { Object.keys(f).forEach(k => f[k] = ''); $('#pq').value = ''; drawList(); $('#pq').focus(); }
    else if (d.find !== undefined) { Object.keys(f).forEach(k => f[k] = ''); f.q = d.find; view = null; if (location.hash === '#proyectos') route(); }
    if (!tema.solo && t.hash && t.hash === location.hash && t.pathname === location.pathname && t.host === location.host) { e.preventDefault(); route(); }
    if (d.t) track('clic', { id: d.t });
  });
  document.addEventListener('input', e => { if (e.target.id === 'pq') { f.q = e.target.value; drawList(); } });
  document.addEventListener('submit', e => { if (e.target.id === 'cform') { e.preventDefault(); channel(); } if (e.target.id === 'hsearch') { e.preventDefault(); Object.keys(f).forEach(k => f[k] = ''); f.q = $('#hq').value; view = null; location.hash = '#proyectos'; } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !chat.hidden && !dlg.open) closeChat(); });
  addEventListener('hashchange', () => { if (dlg.open) dlg.close(); route(); });

  const langs = () => `<div class="lang" role="group" aria-label="${X('Idioma', 'Language')}"><button type="button" data-lang="es" lang="es">ES</button><button type="button" data-lang="en" lang="en">EN</button></div>`;
  /* Menú y pie de todo el sitio. b: '' en la portada, '/' en las demás páginas */
  const menu = (b, aqui) => {
    const s = [['resultados', X('Resultados', 'Results')], ['trayectoria', X('Trayectoria', 'Career')], ['especialidades', X('Especialidades', 'Expertise')]];
    const pr = b ? '/proyectos/' + (lang === 'en' ? 'en/' : '') : '#proyectos';
    return `<nav class="w" aria-label="${X('Principal', 'Main')}"><a class="me0" href="${b || '#'}">Fernando Gómez</a>${s.map(l => `<a class="l" href="${b}#${l[0]}">${l[1]}</a>`).join('')}<a href="${pr}"${aqui === 'proyectos' ? ' aria-current="page"' : ''}>${X('Proyectos', 'Projects')}</a><a class="l" href="${b}#contacto">${X('Contacto', 'Contact')}</a>${langs()}</nav>`;
  };
  const pie = () => `Fernando Gómez Guerrero · ${T(D.rol)} · ${X('Ciudad de México', 'Mexico City')}`;
  window.App = { D, menu, pie, T, X, esc, $, $$, viz, kpis, btn, chatBtn, arrow, langs, track, start(t) { tema = t; draw(); route(true); } };
})();
