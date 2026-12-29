/* PIKAZO · Cotizar: ventana para elegir qué se cotiza. La usan la página principal y Mi portafolio.
   El gran formato solo aparece en Mi portafolio (window.Cotizar.abrir({ portal: true, cliente: 'Nombre' })).
   Cada pedido queda guardado en el servidor con su número de orden (en la página principal con nombre y teléfono;
   en Mi portafolio con la cuenta del cliente) y después se avisa por WhatsApp con ese número. */
(() => {
  const WA = 'https://wa.me/50230967362?text=';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CATS = [
    { id: 'redes', n: 'Redes sociales', d: 'Artes, reels, historias y planes mensuales.' },
    { id: 'wa', n: 'WhatsApp Business', d: 'Estados, catálogo y foto de perfil.' },
    { id: 'web', n: 'Página web', d: 'Elija lo que necesita su página.' },
    { id: 'paq', n: 'Paquetería y etiquetas', d: 'Etiquetas y empaques para sus productos.' },
    { id: 'rot', n: 'Rótulos', d: 'Letras 3D con o sin luz.' },
    { id: 'gf', n: 'Impresos y gran formato', d: 'Mantas vinílicas, adhesivos, vinil textil y DTF UV.', portal: true },
    { id: 'otro', n: '¿No encuentra su producto?', d: 'Díganos qué es y envíenos una foto o un video.' }
  ];
  // Si el servidor no responde, se usan estos precios; los de verdad los cambia PIKAZO en su panel (pestaña Página web)
  let WEB = { base: { nombre: 'Página sencilla', precio: 900, mes: 300 }, funciones: [
    ['productos6', '6 productos más', 'catalogo', 120, 'Aparte de los 12 que ya incluye. Con la foto mejorada y 3 cambios por producto.'], ['catalogo', '12 productos más', 'catalogo', 210, 'Con la foto mejorada y 3 cambios por producto. Si necesita más, escríbalo en su pedido.'], ['galeria', 'Galería de trabajos', 'galeria', 400, 'Para mostrar lo que hace, como un portafolio.'],
    ['carrito', 'Carrito de pedidos por WhatsApp', 'carrito', 800, 'El cliente arma su pedido y le llega a su WhatsApp.'], ['tarjeta', 'Pago con tarjeta', 'tarjeta', 1500, 'El cliente paga en la página.'],
    ['panel', 'Panel para cambiar precios, existencias y promos', 'panel', 1200, 'Usted cambia su página sin depender de nadie.'], ['promos', 'Promos que se ocultan solas al vencer', 'promo', 300, ''],
    ['citas', 'Reserva de citas', 'citas', 900, 'Sus clientes eligen día y hora.'], ['form', 'Formulario de contacto o cotización', 'form', 300, ''],
    ['usuarios', 'Usuario y contraseña para sus clientes', 'usuario', 1500, ''], ['avisos', 'Aviso al celular de cada pedido', 'aviso', 500, ''],
    ['codigos', 'Códigos de descuento o de embajador', 'codigo', 750, '']
  ].map(x => ({ id: x[0], nombre: x[1], icono: x[2], precio: x[3], detalle: x[4] })) };
  const ICO = {   // íconos de línea, 24 x 24
    catalogo: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    galeria: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/>',
    carrito: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h12L22 7H6"/>',
    tarjeta: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    panel: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    promo: '<path d="M20 12 12 20 3 11V3h8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    citas: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
    form: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    aviso: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4Z"/><path d="M10 21h4"/>',
    codigo: '<path d="M4 8V5h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4Z"/><path d="M10 9l4 4M14 9h0M10 13h0"/>',
    idioma: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    foco: '<circle cx="12" cy="10" r="6"/><path d="M9 20h6M10 16h4"/>'
  };
  const ico = k => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k] || ICO.foco}</svg>`;
  const Q = n => 'Q' + Number(n || 0).toLocaleString('en-US');
  const SRV = () => window.PIKAZO_SRV || window.SERVIDOR || '';
  const llamar = (accion, d) => fetch(SRV(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: accion, d: d || {} }) }).then(r => r.json());
  let webListo = false;
  function cargarWeb() { if (webListo || !SRV() || window.WEB_DEMO) { if (window.WEB_DEMO) WEB = window.WEB_DEMO; return; } webListo = true;
    llamar('web_funciones').then(r => { if (r && r.base && Array.isArray(r.funciones)) WEB = r; }).catch(() => {}); }
  const GF = ['Manta vinílica', 'Adhesivo o vinil', 'Vinil textil', 'DTF UV', 'Otro'];
  const css = `.cz{position:fixed;inset:0;z-index:90;background:rgba(20,14,50,.55);display:flex;align-items:flex-end;justify-content:center}
.cz[hidden]{display:none}.cz>div{background:#fff;color:#201452;width:100%;max-width:560px;max-height:92dvh;overflow:auto;border-radius:22px 22px 0 0;padding:22px 20px 26px;font:16px/1.45 Inter,system-ui,sans-serif}
@media(min-width:700px){.cz{align-items:center}.cz>div{border-radius:22px}}
.cz h3{font:800 22px/1.15 'Bricolage Grotesque',Inter,sans-serif;margin:0 0 4px}.cz p{margin:4px 0;color:#5b5677;font-size:14px}
.cz .op{display:block;width:100%;text-align:left;border:1.5px solid #e2e0ea;border-radius:14px;padding:12px 14px;margin-top:8px;background:#fff;font:inherit;color:inherit;cursor:pointer}
.cz .op b{display:block}.cz .op span{font-size:14px;color:#5b5677}.cz .op:focus-visible,.cz button:focus-visible{outline:3px solid #FFD302;outline-offset:2px}
.cz label.ck{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #eeecf5;font-size:15px}.cz label.ck input{width:20px;height:20px;margin-top:1px;flex:none}
.cz .ok{display:block;width:100%;margin-top:16px;padding:13px;border:0;border-radius:12px;background:#FFD302;color:#201452;font:700 16px Inter,sans-serif;text-align:center;text-decoration:none;cursor:pointer}
.cz .x{float:right;border:0;background:none;font-size:26px;line-height:1;color:#201452;cursor:pointer;padding:4px 8px}
.cz input[type=text],.cz select,.cz textarea{width:100%;padding:10px 11px;border:1px solid #d9d6e6;border-radius:10px;font:inherit;font-size:16px;margin-top:4px;box-sizing:border-box}
.cz .lb{display:block;font-size:13px;font-weight:600;margin-top:12px}.cz .pr{font-weight:700;white-space:nowrap}.cz .atras{border:0;background:none;color:#201452;font-weight:600;padding:0;margin-bottom:8px;cursor:pointer}
.cz .fw{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}@media(max-width:420px){.cz .fw{grid-template-columns:minmax(0,1fr)}}
.cz .fn{position:relative;display:flex;flex-direction:column;gap:4px;border:1.5px solid #e2e0ea;border-radius:14px;padding:12px;cursor:pointer;font-size:14px}
.cz .fn input{position:absolute;opacity:0;pointer-events:none}.cz .fn svg{color:#201452}.cz .fn b{font-size:14px;line-height:1.25}.cz .fn small{color:#5b5677;font-size:12px}
.cz .fn .pr{color:#201452;font:700 16px/1.3 Inter,system-ui,sans-serif}.cz .fn:has(input:checked){border-color:#201452;background:#fff8cc}.cz .fn:has(input:checked)::after{content:'✓';position:absolute;top:8px;right:10px;font-weight:800}
.cz .fn:has(input:focus-visible){outline:3px solid #FFD302;outline-offset:2px}
.cz .tot{position:sticky;bottom:-26px;background:#fff;border-top:1px solid #eeecf5;margin:14px -20px 0;padding:12px 20px 0}.cz .tot b{font:800 22px 'Bricolage Grotesque',Inter,sans-serif}
.cz .num{font:800 28px 'Bricolage Grotesque',Inter,sans-serif;margin:8px 0;letter-spacing:.02em}.cz .wa2{background:#25D366;color:#fff}`;
  let caja, op = {};
  const pon = h => { caja.firstElementChild.innerHTML = '<button class="x" type="button" data-cz="cerrar" aria-label="Cerrar">×</button>' + h; };
  const quien = () => op.cliente ? ` Soy ${op.cliente}.` : '';
  function inicio() {
    const l = CATS.filter(c => !c.portal || op.portal);
    pon(`<h3>¿Qué desea cotizar?</h3><p>${op.enviar ? 'Elija una opción y su pedido queda en «Mis pedidos», con su estado.' : 'Elija una opción. Su pedido queda guardado con un número de orden y nos avisa por WhatsApp.'}</p>
      ${l.map(c => `<button class="op" type="button" data-cz="cat" data-v="${c.id}"><b>${esc(c.n)}</b><span>${esc(c.d)}</span></button>`).join('')}`);
  }
  const contacto = () => op.enviar ? '' : (k => `<span class="lb">Sus datos, para responderle</span>
      <label class="lb" for="cz-qn" style="margin-top:6px;font-weight:400">Nombre</label><input type="text" id="cz-qn" maxlength="60" autocomplete="name" value="${esc(k.n || '')}">
      <label class="lb" for="cz-qt" style="font-weight:400">Teléfono o WhatsApp</label><input type="text" id="cz-qt" maxlength="12" inputmode="tel" autocomplete="tel" placeholder="Ej. 5555 1234" value="${esc(k.t || '')}">`)(guardado());
  const guardado = () => { try { return JSON.parse(localStorage.getItem('pikazo_contacto') || '{}'); } catch (e) { return {}; } };
  const archivoCampo = () => '<label class="lb" for="cz-arch">Foto o video (opcional)</label><input type="file" id="cz-arch" accept="image/*,video/*">';
  function web() {
    const b = WEB.base;
    pon(`<button class="atras" type="button" data-cz="inicio">← Otras opciones</button><h3>Su página web</h3>
      <p>La base es una <b>${esc(b.nombre)}</b>: ${Q(b.precio)}, sin cuota mensual (una página, hasta 12 productos, botón de WhatsApp y 3 cambios). Marque las funciones que desea agregarle; puede elegir varias.</p>
      <div class="fw">${WEB.funciones.map((f, i) => `<label class="fn"><input type="checkbox" name="cze" value="${i}" data-czc="1">${ico(f.icono)}<b>${esc(f.nombre)}</b>${f.detalle ? `<small>${esc(f.detalle)}</small>` : ''}<span class="pr">+ ${Q(f.precio)}</span></label>`).join('')}</div>
      <label class="ck" for="cz-mes" style="margin-top:8px"><input type="checkbox" id="cz-mes" data-czc="1"><span><b>Dominio propio y 3 cambios al mes: ${Q(b.mes)} al mes</b><br><small>Su página con su nombre (sunegocio.com). Es opcional, menos cuando lleva pago con tarjeta.</small></span></label>
      <label class="lb" for="cz-nota">¿De qué es su negocio? (opcional)</label><input type="text" id="cz-nota" maxlength="200">
      ${contacto()}
      <div class="tot"><p>Total aproximado</p><b id="cz-tot">${Q(b.precio)}</b> <span id="cz-tm">sin cuota mensual</span><p>Le confirmamos el precio final al revisar su pedido.</p>
      <button class="ok" type="button" data-cz="mandarweb">Enviar pedido</button></div>`);
  }
  function totalWeb() { const ex = [...caja.querySelectorAll('input[name=cze]:checked')].map(i => WEB.funciones[+i.value]); return { ex: ex, mes: ex.some(f => f.id === 'tarjeta') || !!(document.getElementById('cz-mes') || {}).checked, tot: WEB.base.precio + ex.reduce((m, f) => m + Number(f.precio || 0), 0) }; }
  function gf() {
    pon(`<button class="atras" type="button" data-cz="inicio">← Otras opciones</button><h3>Impresos y gran formato</h3><p>Con la medida y la cantidad le enviamos el precio.</p>
      <label class="lb" for="cz-que">Qué necesita</label><select id="cz-que">${GF.map(g => `<option>${esc(g)}</option>`).join('')}</select>
      <label class="lb" for="cz-med">Medida (ancho por alto)</label><input type="text" id="cz-med" placeholder="Ej. 2 m x 1 m" maxlength="60">
      <label class="lb" for="cz-can">Cantidad</label><input type="text" id="cz-can" inputmode="numeric" maxlength="10" value="1">
      <label class="ck"><input type="checkbox" id="cz-ins"><span>Con instalación</span></label>
      <label class="lb" for="cz-det">Detalles (opcional)</label><textarea id="cz-det" maxlength="300" rows="3"></textarea>
      ${archivoCampo()}${contacto()}
      <button class="ok" type="button" data-cz="mandargf">Enviar pedido</button>`);
  }
  async function subir(f, b) {   // foto o video desde la página principal, por partes de 4 MB
    const r = await llamar('w_subir_ini', { nombre: f.name, mime: f.type, tam: f.size }); if (!r || r.error) throw new Error((r && r.error) || 'No se pudo subir el archivo.');
    for (let n = 0; n * r.parte < f.size; n++) {
      const buf = new Uint8Array(await f.slice(n * r.parte, Math.min(f.size, (n + 1) * r.parte)).arrayBuffer()); let bin = '';
      for (let k = 0; k < buf.length; k += 32768) bin += String.fromCharCode.apply(null, buf.subarray(k, k + 32768));
      if (b) b.textContent = 'Subiendo archivo ' + Math.round(100 * Math.min(1, (n + 1) * r.parte / f.size)) + ' %';
      const q = await llamar('w_subir_parte', { sid: r.sid, n: n, b64: btoa(bin) }); if (!q || q.error) throw new Error((q && q.error) || 'No se pudo subir el archivo.');
      if (q.archivo) return q.archivo;
    }
    throw new Error('No se pudo subir el archivo.');
  }
  const waLink = (id, tipo) => WA + encodeURIComponent(id ? `Hola PIKAZO, le hice un pedido (${tipo}). El número de orden es ${id}.` : `Hola PIKAZO, quiero cotizar: ${tipo}.`);
  async function ir(m, tipo, archivo) {   // guarda el pedido con su número y después ofrece avisar por WhatsApp
    const b = caja.querySelector('.ok'), det = m.replace(/^Hola PIKAZO,[^.]*\.?\s*/, '');
    let r;
    if (op.enviar) {   // Mi portafolio: con la cuenta del cliente
      if (b) { b.disabled = true; b.textContent = 'Enviando…'; }
      r = await op.enviar({ tipo: tipo, detalle: det, archivo: archivo || null, avance: t => { if (b) b.textContent = t; } });
    } else {           // página principal: nombre y teléfono
      const nom = v('cz-qn').trim(), tel = v('cz-qt').replace(/\D/g, '');
      if (nom.length < 2) return alerta('Falta su nombre.');
      if (tel.length !== 8) return alerta('Revise su número de teléfono: son 8 dígitos.');
      try { localStorage.setItem('pikazo_contacto', JSON.stringify({ n: nom, t: tel })); } catch (e) {}
      if (b) { b.disabled = true; b.textContent = 'Enviando…'; }
      try {
        const arch = archivo && !window.PEDIDO_DEMO ? await subir(archivo, b) : '';
        r = window.PEDIDO_DEMO ? window.PEDIDO_DEMO() : await llamar('pedido_web', { nombre: nom, tel: tel, tipo: tipo, detalle: det, archivo: arch });
      } catch (e) { r = { error: e.message, sinServidor: !/MB|fotos|archivo/i.test(e.message) }; }
    }
    if (r && r.ok) return pon(`<h3>Pedido guardado</h3><p>Su número de orden es:</p><div class="num">${esc(r.id)}</div>
      <p>${op.enviar ? 'Lo puede seguir en «Mis pedidos». ' : ''}Avísenos por WhatsApp con este número y lo atendemos.</p>
      <a class="ok wa2" href="${waLink(r.id, tipo)}" target="_blank" rel="noopener">Avisar por WhatsApp</a><button class="ok" type="button" data-cz="cerrar" style="background:#f0eef7">Listo</button>`);
    if (b) { b.disabled = false; b.textContent = 'Intentar de nuevo'; }
    const valida = r && r.error && /nombre|tel[eé]fono|MB|fotos o videos|describir|archivo/i.test(r.error);
    if (!op.enviar && !valida) r = { error: 'En este momento no pudimos guardar su pedido. Puede enviarlo por WhatsApp y lo atendemos igual.', sinServidor: true };
    alerta((r && r.error) || 'No se pudo enviar.');
    if (r && r.sinServidor && !caja.querySelector('.wa2')) caja.firstElementChild.insertAdjacentHTML('beforeend', `<a class="ok wa2" href="${WA + encodeURIComponent(m)}" target="_blank" rel="noopener">Enviar sin número por WhatsApp</a>`);
  }
  const alerta = t => { let a = caja.querySelector('.err'); if (!a) { a = document.createElement('p'); a.className = 'err'; a.style.color = '#b91c1c'; caja.firstElementChild.appendChild(a); } a.textContent = t; };
  function simple(c) {   // en Mi portafolio, antes de enviar se pide el detalle
    pon(`<button class="atras" type="button" data-cz="inicio">← Otras opciones</button><h3>${esc(c.n)}</h3><p>${esc(c.d)}</p>
      <label class="lb" for="cz-det">¿Qué necesita?</label><textarea id="cz-det" maxlength="800" rows="4"></textarea>
      ${archivoCampo()}${contacto()}
      <button class="ok" type="button" data-cz="mandarsimple" data-v="${c.id}">Enviar pedido</button>`);
  }
  function otro() {
    pon(`<button class="atras" type="button" data-cz="inicio">← Otras opciones</button><h3>¿No encuentra su producto?</h3><p>Cuéntenos qué es y, si puede, agregue una foto o un video de lo que busca.</p>
      <label class="lb" for="cz-nom">¿Cómo se llama o qué es?</label><input type="text" id="cz-nom" maxlength="80" placeholder="Ej. Banderola con forma de gota">
      <label class="lb" for="cz-det">Detalles (medida, cantidad, para cuándo)</label><textarea id="cz-det" maxlength="800" rows="3"></textarea>
      ${archivoCampo()}${contacto()}
      <button class="ok" type="button" data-cz="mandarotro">Enviar pedido</button>`);
  }
  const v = id => (document.getElementById(id) || {}).value || '';
  const arch = () => { const f = (document.getElementById('cz-arch') || {}).files; return f && f[0]; };
  function cerrar() { caja.hidden = true; document.body.style.overflow = ''; }
  const ACC = {
    cerrar, inicio,
    cat(id) {
      if (id === 'web') return web();
      if (id === 'gf') return gf();
      if (id === 'otro') return otro();
      simple(CATS.find(x => x.id === id));
    },
    mandarsimple(id) { const c = CATS.find(x => x.id === id), t = v('cz-det').trim(); if (t.length < 3) return alerta('Falta contarnos qué necesita.'); ir(`Hola PIKAZO,${quien()} quiero cotizar: ${c.n}.\n${t}`, c.n, arch()); },
    mandarotro() {
      const n = v('cz-nom').trim(), t = v('cz-det').trim(), f = (document.getElementById('cz-arch') || {}).files; if (!n) return alerta('Falta el nombre del producto.');
      ir(`Hola PIKAZO,${quien()} no encontré mi producto: ${n}.` + (t ? `\n${t}` : ''), 'No encuentra su producto: ' + n, f && f[0]);
    },
    mandarweb() {
      const t = totalWeb(), b = WEB.base;
      ir(`Hola PIKAZO,${quien()} quiero cotizar una página web.\nBase: ${b.nombre} (${Q(b.precio)}).` + (t.ex.length ? `\nFunciones: ${t.ex.map(f => f.nombre + ' (' + Q(f.precio) + ')').join(', ')}.` : '') + `\nTotal aproximado: ${Q(t.tot)}${t.mes ? ` y ${Q(b.mes)} al mes (dominio propio y 3 cambios)` : ', sin cuota mensual'}.` + (v('cz-nota').trim() ? `\nMi negocio: ${v('cz-nota').trim()}.` : ''), 'Página web');
    },
    mandargf() {
      ir(`Hola PIKAZO,${quien()} quiero cotizar ${v('cz-que')}.\nMedida: ${v('cz-med').trim() || 'por definir'}. Cantidad: ${v('cz-can').trim() || '1'}.` + (document.getElementById('cz-ins').checked ? ' Con instalación.' : '') + (v('cz-det').trim() ? `\n${v('cz-det').trim()}` : ''), 'Gran formato: ' + v('cz-que'), arch());
    }
  };
  function abrir(o) {
    op = o || {};
    if (!caja) {
      const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      caja = document.createElement('div'); caja.className = 'cz'; caja.hidden = true; caja.setAttribute('role', 'dialog'); caja.setAttribute('aria-modal', 'true'); caja.innerHTML = '<div></div>';
      caja.addEventListener('click', e => { if (e.target === caja) return cerrar(); const b = e.target.closest('[data-cz]'); if (b) ACC[b.dataset.cz](b.dataset.v); });
      caja.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.czc) { const o = document.getElementById('cz-tot'); const t = totalWeb(), m = document.getElementById('cz-mes'), s = document.getElementById('cz-tm'), pide = t.ex.some(f => f.id === 'tarjeta'); if (o) o.textContent = Q(t.tot); if (m) { if (pide) m.checked = true; m.disabled = pide; } if (s) s.textContent = t.mes ? 'y ' + Q(WEB.base.mes) + ' al mes' : 'sin cuota mensual'; } });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !caja.hidden) cerrar(); });
      document.body.appendChild(caja);
    }
    cargarWeb(); inicio(); caja.hidden = false; document.body.style.overflow = 'hidden'; caja.querySelector('.op').focus();
  }
  window.Cotizar = { abrir };
})();
