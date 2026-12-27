/* PIKAZO · Talentos, Comunidad (feed de tips) y botón Cotizar de la página principal */
(() => {
  const $ = id => document.getElementById(id);
  const es = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const WA = 'https://wa.me/', MIO = '50230967362';

  /* ---- Talentos: personas con las que trabajamos (con su permiso) ---- */
  const TAL = [
    ['Edgar Salguero', 'Influencer y conductor', 'Crea contenido para redes sociales y conduce eventos.', '54764725'],
    ['Lupita García', "Locutora · Lupita's Voice", 'Voz de radio y perifoneo para promocionar negocios.', '30034878'],
    ['Antonio Madrid', 'Fotógrafo', 'Fotografía; estudia Ciencias de la Comunicación en Chiquimula.', '48470648'],
    ['Gandhari Pérez', 'Coordinadora de eventos', 'Usted le cuenta la idea; ella arma el equipo, le dice cuánto sale y se encarga de todo.', ''],
    ['Licda. Delmi Mata', 'Comunicóloga', 'Licenciada en Ciencias de la Comunicación.', ''],
    ['Emerson Leonel', 'Comunicador', 'Cierra la carrera de Ciencias de la Comunicación.', '']
  ];
  const ini = n => n.replace(/^Licda\.\s*/, '').split(' ').slice(0, 2).map(w => w[0]).join('');
  const t = $('tal');
  const tarjeta = p => `<article class="ta"><div class="av" aria-hidden="true">${es(ini(p[0]))}</div><div><h3>${es(p[0])}</h3><em>${es(p[1])}</em><p>${es(p[2])}</p>
    <a href="${WA}${p[3] ? '502' + p[3] : MIO}?text=${encodeURIComponent(p[3] ? 'Hola ' + p[0].replace(/^Licda\.\s*/, '').split(' ')[0] + ', lo encontré en la página de PIKAZO.' : 'Hola Pikazo, quiero contactar a ' + p[0] + '.')}" target="_blank" rel="noopener">${p[3] ? 'Escribirle por WhatsApp' : 'Contactar por PIKAZO'}</a></div></article>`;
  const fotoOk = u => /^https:\/\/lh3\.googleusercontent\.com\/d\/[-\w]+=s\d+$/.test(u || '') ? u : '';
  const tarjetaSrv = x => `<article class="ta">${fotoOk(x.foto) ? `<img class="av" src="${fotoOk(x.foto)}" alt="" loading="lazy" style="object-fit:cover">` : `<div class="av" aria-hidden="true">${es(ini(x.nombre))}</div>`}<div><h3>${es(x.nombre)}</h3><em>${es(x.dedica)}</em><p>${es(String(x.servicios).slice(0, 140))}</p>
    <a href="talento.html?t=${encodeURIComponent(x.slug)}">Ver su perfil</a></div></article>`;
  if (t) t.innerHTML = TAL.map(tarjeta).join('');
  if (t && window.PIKAZO_SRV) fetch(window.PIKAZO_SRV, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'talentos', d: {} }) })
    .then(r => r.json()).then(r => { const L = (r && r.talentos) || []; if (!L.length) return;   /* los aprobados en el panel van primero; los de la lista fija que no estén, después */
      const key = n => String(n).replace(/^Licda?\.\s*/, '').toLowerCase().split(' ').slice(0, 2).join(' ');
      const ya = L.map(x => key(x.nombre)); t.innerHTML = L.map(tarjetaSrv).join('') + TAL.filter(p => ya.indexOf(key(p[0])) < 0).map(tarjeta).join(''); }).catch(() => {});

  /* ---- Lo más nuevo: el bloque del inicio que va rotando solo (promos, tips, talentos y trabajos) ---- */
  let TIPS = [], pos = 0, reloj = null, quieto = false;
  const corto = (x, n) => { x = String(x || ''); return x.length > n ? x.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : x; };
  function lista() {
    const L = [['Nuevo', 'Vea las redes de su negocio antes de publicar', '#portafolio']];
    (window.PROMOS_VIVAS || []).forEach(x => L.push(['Promo', x.t + ' · ' + x.p + ' · ' + x.v, '#promos']));
    const g = [...document.querySelectorAll('#gal figure img')].map(i => [i.getAttribute('src'), i.alt]);   // trabajos de la galería
    const ts = TIPS.slice(0, 6), tl = TAL.slice();
    for (let i = 0; i < Math.max(ts.length, tl.length, g.length); i++) {   // intercala para que no se repita el tipo
      if (ts[i]) L.push(['Tip', corto(ts[i].texto, 90), '#comunidad']);
      if (tl[i]) L.push(['Talento', tl[i][0] + ' · ' + tl[i][1], '#talentos']);
      if (g[i]) L.push(['Trabajo', g[i][1], '#trabajos', g[i][0]]);
    }
    return L;
  }
  function armar() {
    const v = $('vivo'); if (!v) return;
    const L = lista(); if (pos >= L.length) pos = 0;
    const x = L[pos];
    v.innerHTML = `<a class="vi" href="${x[2]}">${x[3] ? `<img src="${x[3]}" alt="" width="48" height="48" loading="lazy">` : ''}<b>${es(x[0])}</b><span>${es(x[1])}</span><i aria-hidden="true">→</i></a>
      <div class="pt" role="group" aria-label="Lo más nuevo">${L.map((_, i) => `<button type="button" data-ir="${i}" aria-label="Ver ${i + 1} de ${L.length}"${i === pos ? ' aria-current="true"' : ''}></button>`).join('')}</div>`;
    clearTimeout(reloj); if (!quieto) reloj = setTimeout(() => { pos++; armar(); }, 5000);
  }
  const vv = $('vivo');
  if (vv) {
    vv.addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) { pos = +b.dataset.ir; armar(); } });
    vv.addEventListener('mouseenter', () => { quieto = true; clearTimeout(reloj); });
    vv.addEventListener('mouseleave', () => { quieto = false; armar(); });
    document.addEventListener('pikazo:vivo', armar);
    armar();
  }

  /* ---- Comunidad: feed de tips aprobados por PIKAZO, cada uno con su dibujo ---- */
  const DIB = {   // un dibujo sencillo por tema
    reloj: '<circle cx="60" cy="40" r="22" fill="#fff"/><path d="M60 26v15l10 6" stroke="#201452" stroke-width="5" fill="none" stroke-linecap="round"/>',
    perfil: '<circle cx="60" cy="40" r="24" fill="#fff"/><circle cx="60" cy="34" r="8" fill="#201452"/><path d="M46 54c3-8 25-8 28 0" fill="#201452"/>',
    plato: '<ellipse cx="60" cy="48" rx="30" ry="9" fill="#fff"/><path d="M40 46a20 16 0 0 1 40 0Z" fill="#fff"/><path d="M58 22h4v8h-4z" fill="#fff"/>',
    etiqueta: '<path d="M38 22h30l16 18-16 18H38Z" fill="#fff"/><circle cx="48" cy="40" r="5" fill="#201452"/>',
    tijera: '<circle cx="46" cy="52" r="8" fill="none" stroke="#fff" stroke-width="5"/><circle cx="74" cy="52" r="8" fill="none" stroke="#fff" stroke-width="5"/><path d="M50 46 76 18M70 46 44 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    video: '<rect x="34" y="22" width="52" height="36" rx="8" fill="#fff"/><path d="M55 31v18l14-9Z" fill="#201452"/>',
    chat: '<path d="M34 24h52v28H58l-12 10v-10H34Z" fill="#fff"/><circle cx="50" cy="38" r="3" fill="#201452"/><circle cx="60" cy="38" r="3" fill="#201452"/><circle cx="70" cy="38" r="3" fill="#201452"/>',
    calendario: '<rect x="36" y="22" width="48" height="38" rx="6" fill="#fff"/><path d="M36 32h48" stroke="#201452" stroke-width="4"/><circle cx="60" cy="46" r="5" fill="#201452"/>',
    tienda: '<path d="M34 30h52l-4-10H38Z" fill="#fff"/><rect x="38" y="32" width="44" height="28" fill="#fff"/><rect x="54" y="42" width="12" height="18" fill="#201452"/>',
    foco: '<circle cx="60" cy="36" r="16" fill="#fff"/><rect x="53" y="50" width="14" height="10" rx="2" fill="#fff"/>'
  };
  const TEMA = [[/hora/i, 'reloj'], [/perfil/i, 'perfil'], [/restaur|comida|men[uú]/i, 'plato'], [/etiqueta|producto|foto/i, 'etiqueta'], [/sal[oó]n|barber/i, 'tijera'],
    [/video|reel/i, 'video'], [/mensaje|whats/i, 'chat'], [/temporada|fecha/i, 'calendario'], [/tienda|boutique|servicio/i, 'tienda']];
  const FONDOS = ['#201452', '#FFD302', '#2d226f', '#3a2c8c'];
  const dibujo = (tema, i) => { const k = (TEMA.find(x => x[0].test(tema)) || [0, 'foco'])[1], f = FONDOS[i % FONDOS.length];
    return `<svg viewBox="0 0 120 80" aria-hidden="true"><rect width="120" height="80" fill="${f}"/>${f === '#FFD302' ? DIB[k].replace(/#fff/g, 'TMP').replace(/#201452/g, '#FFD302').replace(/TMP/g, '#201452') : DIB[k]}</svg>`; };
  function pintar(l) {
    if (!Array.isArray(l) || !l.length || !$('tips')) return;
    TIPS = l; armar();
    $('tips').innerHTML = l.slice(0, 30).map((x, i) => `<article class="post"><header><img src="assets/iso.svg" alt="" width="34" height="34"><div><b>Comunidad PIKAZO</b><small>${es(x.tema)}</small></div></header>
      <div class="ilu">${dibujo(x.tema, i)}</div><p>${es(x.texto)}</p></article>`).join('');
    $('comunidad').hidden = false; if ($('m-com')) $('m-com').hidden = false;
  }
  if (window.TIPS_DEMO) pintar(window.TIPS_DEMO);   // solo en la vista previa
  else fetch(window.PIKAZO_SRV, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'comunidad', d: {} }) })
    .then(r => r.json()).then(r => { if (r) pintar(r.tips); }).catch(() => {});

  /* ---- Cotizar: abre la ventana para elegir qué se cotiza ---- */
  document.addEventListener('click', e => { const b = e.target.closest('[data-cotizar]'); if (b && window.Cotizar) { e.preventDefault(); window.Cotizar.abrir({}); } });
})();
