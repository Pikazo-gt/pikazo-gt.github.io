/* PIKAZO · Talentos, Comunidad (feed de tips) y botón Cotizar de la página principal */
(() => {
  const $ = id => document.getElementById(id);
  const es = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ICO_P = { mic: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3', musica: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z', camara: 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', vivo: 'M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13', video: 'M3 7h12v10H3zM15 10l6-3v10l-6-3', libro: 'M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14', estrella: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z', gente: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6', calendario: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', gancho: 'M12 8a2 2 0 1 1 2-2c0 1.2-2 1.6-2 3l8.4 6.2a1 1 0 0 1-.6 1.8H4.2a1 1 0 0 1-.6-1.8L12 9', corazon: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z', ventas: 'M4 20V11M10 20V5M16 20v-6M2 20h20', megafono: 'M3 10v4h4l8 5V5l-8 5zM18 9a4 4 0 0 1 0 6', bandeja: 'M4 16h16M6 16a6 6 0 0 1 12 0M12 7v3M3 19h18', pincel: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3', brillo: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6' };
  const ICO_R = [[/venta|asesor|emprend/, 'ventas'], [/canto|músic|musica|guitarr/, 'musica'], [/conduc|locuc|perifo|maestr/, 'mic'], [/vivo|transmis/, 'vivo'], [/foto|cámara|camara|ilumin/, 'camara'], [/video|audiovis/, 'video'], [/story|guion|escrit|redac/, 'libro'], [/niñ/, 'corazon'], [/evento/, 'calendario'], [/model|pasarel|ropa/, 'gancho'], [/redes|influ|comunic|públic|public/, 'megafono'], [/meser/, 'bandeja'], [/maquill|decora|peinad|manual|carita/, 'pincel'], [/equipo|anfitri|recep|protocol|atenci/, 'gente'], [/actua|baile|anima|coreo|teatr/, 'estrella']];
  const ico = n => { const k = String(n || '').toLowerCase(), r = ICO_R.find(x => x[0].test(k)); return `<svg class="ic" style="width:13px;height:13px;vertical-align:-2px;margin-right:4px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO_P[r ? r[1] : 'brillo']}"/></svg>`; };
  const WA = 'https://wa.me/', MIO = '50230967362';

  /* ---- Talentos: personas con las que trabajamos (con su permiso) ---- */
  const TAL = [
    ['Edgar Salguero', 'Influencer y conductor', 'Crea contenido para redes sociales y conduce eventos.', '', 'Conductores'],
    ['Lupita García', "Locutora · Lupita's Voice", 'Voz de radio y perifoneo para promocionar negocios.', '', 'Locución'],
    ['Antonio Madrid', 'Videógrafo', 'Videografía; estudia Ciencias de la Comunicación en Chiquimula.', '', 'Video'],
    ['Gandhari Pérez', 'Coordinadora de eventos', 'Usted le cuenta la idea; ella arma el equipo, le dice cuánto sale y se encarga de todo.', '', 'Eventos'],
    ['Licda. Delmi Mata', 'Comunicóloga', 'Licenciada en Ciencias de la Comunicación.', '', 'Comunicación'],
    ['Leonel Gómez', 'Conductor de eventos', 'Conduce y coordina eventos.', '', 'Conductores']
  ];
  const ini = n => n.replace(/^Licda\.\s*/, '').split(' ').slice(0, 2).map(w => w[0]).join('');
  const t = $('tal');
  const tarjeta = p => `<article class="ta"><div class="av" aria-hidden="true">${es(ini(p[0]))}</div><div><h3>${es(p[0])}</h3><em>${es(p[1])}</em><p>${es(p[2])}</p>
    <a href="${WA}${MIO}?text=${encodeURIComponent('Hola PIKAZO, me interesa contratar a ' + p[0] + '.')}" target="_blank" rel="noopener">Consultar con PIKAZO</a></div></article>`;
  const fotoOk = u => /^https:\/\/lh3\.googleusercontent\.com\/d\/[-\w]+=s\d+$/.test(u || '') ? u : '';
  const tarjetaSrv = x => `<article class="ta">${fotoOk(x.foto) ? `<div class="av" aria-hidden="true" style="background:#201452 url('${fotoOk(x.foto)}') 50% 10%/170% auto no-repeat"></div>` : `<div class="av" aria-hidden="true">${es(ini(x.nombre))}</div>`}<div><h3>${es(x.nombre)}</h3><em>${es(x.dedica)}</em>${String(x.insignias || '').split(',').map(y => y.trim()).filter(Boolean).slice(0, 4).map(y => `<span style="display:inline-block;background:#FFD302;color:#201452;font-weight:700;font-size:12px;padding:2px 10px;border-radius:999px;margin:4px 4px 0 0">${ico(y)}${es(y)}</span>`).join('')}<p>${es(String(x.servicios).slice(0, 140))}</p>
    <a href="talento.html?t=${encodeURIComponent(x.slug)}">Ver perfil y precios</a></div></article>`;
  /* secciones de Talentos: los aprobados en el panel van primero; los de la lista fija que no estén, después */
  const orden = L => L.sort((a, b) => a.n.replace(/^Licda?\.\s*/, '').localeCompare(b.n.replace(/^Licda?\.\s*/, ''), 'es', { sensitivity: 'base' }));
  /* en orden alfabético por nombre (pedido de Jefe, 29/12/2026) */
  let TODOS = orden(TAL.map(p => ({ n: p[0], cats: [p[4] || 'Otro'], html: tarjeta(p) }))), filtro = 'Todos';
  const pintaTal = () => {
    const cats = ['Todos', 'Anfitriones'].concat([...new Set([].concat(...TODOS.map(x => x.cats)))].filter(c => c !== 'Anfitriones' && c !== 'Otro'));
    const L = TODOS.filter(x => filtro === 'Todos' || x.cats.indexOf(filtro) >= 0);
    t.innerHTML = `<div style="grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px">${cats.map(c => `<button type="button" data-cat="${es(c)}" style="font:600 14px Inter,sans-serif;padding:8px 16px;border-radius:999px;cursor:pointer;border:2px solid #201452;background:${c === filtro ? '#201452' : '#fff'};color:${c === filtro ? '#fff' : '#201452'}">${es(c)}</button>`).join('')}</div>`
      + (L.length ? L.map(x => x.html).join('') : `<p style="grid-column:1/-1">${filtro === 'Anfitriones' ? 'Pronto tendremos anfitriones que reciban a sus invitados en su inauguración o evento. Si necesita uno ya, escríbanos.' : 'Pronto habrá más talentos aquí.'}</p>`);
    t.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { filtro = b.dataset.cat; pintaTal(); });
  };
  if (t) pintaTal();
  if (t && window.PIKAZO_SRV) fetch(window.PIKAZO_SRV, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'talentos', d: {} }) })
    .then(r => r.json()).then(r => { const L = (r && r.talentos) || []; if (!L.length) return;
      const key = n => String(n).replace(/^Licda?\.\s*/, '').toLowerCase().split(' ').slice(0, 2).join(' ');
      const ya = L.map(x => key(x.nombre));
      TODOS = orden(L.map(x => ({ n: String(x.nombre), cats: String(x.categoria || 'Otro').split(',').map(c => c.trim()).filter(Boolean), html: tarjetaSrv(x) })).concat(TAL.filter(p => ya.indexOf(key(p[0])) < 0).map(p => ({ n: p[0], cats: [p[4] || 'Otro'], html: tarjeta(p) })))); pintaTal(); }).catch(() => {});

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
