/* PIKAZO · Cotizar: ventana para elegir qué se cotiza. La usan la página principal y Mi portafolio.
   El gran formato solo aparece en Mi portafolio (window.Cotizar.abrir({ portal: true, cliente: 'Nombre' })).
   Todo termina en un mensaje de WhatsApp ya escrito; no se guarda nada. */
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
  const BASE = [
    ['sencilla', 'Página sencilla', 'Q900 y Q300 al mes', 'Una página, hasta 12 productos, botón de WhatsApp, dominio y 3 cambios al mes.'],
    ['tienda', 'Tienda con pagos en línea', 'desde Q6,500', 'Los clientes compran y pagan con tarjeta en la página.']
  ];
  const EXTRAS = [
    'Catálogo con más de 12 productos', 'Carrito de pedidos que llega por WhatsApp', 'Pago con tarjeta',
    'Usuario y contraseña para tus clientes', 'Panel para cambiar precios, existencias y promos', 'Promos que se ocultan solas al vencer',
    'Galería de trabajos', 'Aviso al celular de cada pedido', 'Formulario de contacto'
  ];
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
.cz .lb{display:block;font-size:13px;font-weight:600;margin-top:12px}.cz .pr{font-weight:700;white-space:nowrap}.cz .atras{border:0;background:none;color:#201452;font-weight:600;padding:0;margin-bottom:8px;cursor:pointer}`;
  let caja, op = {};
  const pon = h => { caja.firstElementChild.innerHTML = '<button class="x" type="button" data-cz="cerrar" aria-label="Cerrar">×</button>' + h; };
  const quien = () => op.cliente ? ` Soy ${op.cliente}.` : '';
  function inicio() {
    const l = CATS.filter(c => !c.portal || op.portal);
    pon(`<h3>¿Qué desea cotizar?</h3><p>${op.enviar ? 'Elija una opción y su pedido queda en «Mis pedidos», con su estado.' : 'Elija una opción y le preparamos el mensaje para WhatsApp.'}</p>
      ${l.map(c => `<button class="op" type="button" data-cz="cat" data-v="${c.id}"><b>${esc(c.n)}</b><span>${esc(c.d)}</span></button>`).join('')}`);
  }
  function web() {
    pon(`<button class="atras" type="button" data-cz="inicio">← Otras opciones</button><h3>Su página web</h3><p>Marque lo que desea que tenga. Lo que no tiene precio aquí lo cotizamos según su negocio.</p>
      <span class="lb">Tipo de página</span>${BASE.map((b, i) => `<label class="ck"><input type="radio" name="czb" value="${i}" ${i ? '' : 'checked'}><span><b>${esc(b[1])}</b> · <span class="pr">${esc(b[2])}</span><br>${esc(b[3])}</span></label>`).join('')}
      <span class="lb">Funciones</span>${EXTRAS.map((x, i) => `<label class="ck"><input type="checkbox" name="cze" value="${i}"><span>${esc(x)}</span></label>`).join('')}
      <label class="lb" for="cz-nota">¿De qué es su negocio? (opcional)</label><input type="text" id="cz-nota" maxlength="200">
      <button class="ok" type="button" data-cz="mandarweb">Enviar por WhatsApp</button>`);
  }
  function gf() {
    pon(`<button class="atras" type="button" data-cz="inicio">← Otras opciones</button><h3>Impresos y gran formato</h3><p>Con la medida y la cantidad le enviamos el precio.</p>
      <label class="lb" for="cz-que">Qué necesita</label><select id="cz-que">${GF.map(g => `<option>${esc(g)}</option>`).join('')}</select>
      <label class="lb" for="cz-med">Medida (ancho por alto)</label><input type="text" id="cz-med" placeholder="Ej. 2 m x 1 m" maxlength="60">
      <label class="lb" for="cz-can">Cantidad</label><input type="text" id="cz-can" inputmode="numeric" maxlength="10" value="1">
      <label class="ck"><input type="checkbox" id="cz-ins"><span>Con instalación</span></label>
      <label class="lb" for="cz-det">Detalles (opcional)</label><textarea id="cz-det" maxlength="300" rows="3"></textarea>
      <button class="ok" type="button" data-cz="mandargf">Enviar por WhatsApp</button>`);
  }
  async function ir(m, tipo, archivo) {   // en Mi portafolio queda como pedido; en la página principal, por WhatsApp
    if (!op.enviar) { window.open(WA + encodeURIComponent(m), '_blank', 'noopener'); return cerrar(); }
    const b = caja.querySelector('.ok'); if (b) { b.disabled = true; b.textContent = 'Enviando…'; }
    const r = await op.enviar({ tipo: tipo, detalle: m.replace(/^Hola Pikazo,[^.]*\.?\s*/, ''), archivo: archivo || null, avance: t => { if (b) b.textContent = t; } });
    if (r && r.ok) pon(`<h3>Pedido recibido</h3><p>Quedó en «Mis pedidos» con el número ${esc(r.id)}. Ahí puede ver cómo va.</p><button class="ok" type="button" data-cz="cerrar">Listo</button>`);
    else { if (b) { b.disabled = false; b.textContent = 'Intentar de nuevo'; } alerta((r && r.error) || 'No se pudo enviar.'); }
  }
  const alerta = t => { let a = caja.querySelector('.err'); if (!a) { a = document.createElement('p'); a.className = 'err'; a.style.color = '#b91c1c'; caja.firstElementChild.appendChild(a); } a.textContent = t; };
  function simple(c) {   // en Mi portafolio, antes de enviar se pide el detalle
    pon(`<button class="atras" type="button" data-cz="inicio">← Otras opciones</button><h3>${esc(c.n)}</h3><p>${esc(c.d)}</p>
      <label class="lb" for="cz-det">¿Qué necesita?</label><textarea id="cz-det" maxlength="800" rows="4"></textarea>
      <button class="ok" type="button" data-cz="mandarsimple" data-v="${c.id}">Enviar pedido</button>`);
  }
  function otro() {
    pon(`<button class="atras" type="button" data-cz="inicio">← Otras opciones</button><h3>¿No encuentra su producto?</h3><p>Cuéntenos qué es. ${op.enviar ? 'Puede agregar una foto o un video de lo que busca.' : 'La foto o el video nos los puede enviar después por WhatsApp.'}</p>
      <label class="lb" for="cz-nom">¿Cómo se llama o qué es?</label><input type="text" id="cz-nom" maxlength="80" placeholder="Ej. Banderola con forma de gota">
      <label class="lb" for="cz-det">Detalles (medida, cantidad, para cuándo)</label><textarea id="cz-det" maxlength="800" rows="3"></textarea>
      ${op.enviar ? '<label class="lb" for="cz-arch">Foto o video (opcional)</label><input type="file" id="cz-arch" accept="image/*,video/*">' : ''}
      <button class="ok" type="button" data-cz="mandarotro">${op.enviar ? 'Enviar pedido' : 'Enviar por WhatsApp'}</button>`);
  }
  const v = id => (document.getElementById(id) || {}).value || '';
  function cerrar() { caja.hidden = true; document.body.style.overflow = ''; }
  const ACC = {
    cerrar, inicio,
    cat(id) {
      if (id === 'web') return web();
      if (id === 'gf') return gf();
      if (id === 'otro') return otro();
      const c = CATS.find(x => x.id === id); if (op.enviar) return simple(c); ir(`Hola Pikazo,${quien()} quiero cotizar: ${c.n}.`, c.n);
    },
    mandarsimple(id) { const c = CATS.find(x => x.id === id), t = v('cz-det').trim(); if (t.length < 3) return alerta('Falta contarnos qué necesita.'); ir(`Hola Pikazo,${quien()} quiero cotizar: ${c.n}.\n${t}`, c.n); },
    mandarotro() {
      const n = v('cz-nom').trim(), t = v('cz-det').trim(), f = (document.getElementById('cz-arch') || {}).files; if (!n) return alerta('Falta el nombre del producto.');
      ir(`Hola Pikazo,${quien()} no encontré mi producto: ${n}.` + (t ? `\n${t}` : ''), 'No encuentra su producto: ' + n, f && f[0]);
    },
    mandarweb() {
      const b = BASE[+(caja.querySelector('input[name=czb]:checked') || { value: 0 }).value];
      const ex = [...caja.querySelectorAll('input[name=cze]:checked')].map(i => EXTRAS[+i.value]);
      ir(`Hola Pikazo,${quien()} quiero cotizar una página web.\nTipo: ${b[1]} (${b[2]}).` + (ex.length ? `\nFunciones: ${ex.join(', ')}.` : '') + (v('cz-nota').trim() ? `\nMi negocio: ${v('cz-nota').trim()}.` : ''), 'Página web');
    },
    mandargf() {
      ir(`Hola Pikazo,${quien()} quiero cotizar ${v('cz-que')}.\nMedida: ${v('cz-med').trim() || 'por definir'}. Cantidad: ${v('cz-can').trim() || '1'}.` + (document.getElementById('cz-ins').checked ? ' Con instalación.' : '') + (v('cz-det').trim() ? `\n${v('cz-det').trim()}` : ''), 'Gran formato: ' + v('cz-que'));
    }
  };
  function abrir(o) {
    op = o || {};
    if (!caja) {
      const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      caja = document.createElement('div'); caja.className = 'cz'; caja.hidden = true; caja.setAttribute('role', 'dialog'); caja.setAttribute('aria-modal', 'true'); caja.innerHTML = '<div></div>';
      caja.addEventListener('click', e => { if (e.target === caja) return cerrar(); const b = e.target.closest('[data-cz]'); if (b) ACC[b.dataset.cz](b.dataset.v); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !caja.hidden) cerrar(); });
      document.body.appendChild(caja);
    }
    inicio(); caja.hidden = false; document.body.style.overflow = 'hidden'; caja.querySelector('.op').focus();
  }
  window.Cotizar = { abrir };
})();
