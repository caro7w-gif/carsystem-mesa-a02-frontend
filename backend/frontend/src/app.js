// ---------- Utilidades ----------
const $ = (s) => document.querySelector(s);
const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else if (v !== null && v !== undefined && v !== false) n.setAttribute(k, v === true ? '' : v); } for (const c of kids.flat()) { if (c === null || c === undefined || c === false) continue; n.append(c.nodeType ? c : document.createTextNode(String(c))); } return n; };
const cop = (v) => '$' + Math.round(v).toLocaleString('es-CO');
const pct = (v) => (Math.round(v * 10) / 10).toLocaleString('es-CO', {minimumFractionDigits: 1}) + ' %';
const bySku = (s) => PRODUCTS.find((p) => p.sku === s);
let nowMin = 9 * 60 + 15;
const isOpen = () => nowMin >= 8 * 60 && nowMin < 18 * 60;
const hhmm = (m) => { const d = ((m % 1440) + 1440) % 1440, h = Math.floor(d / 60), mm = String(d % 60).padStart(2, '0'); return `${((h + 11) % 12) + 1}:${mm} ${h < 12 ? 'a. m.' : 'p. m.'}`; };
const route = () => nowMin < 9 * 60 + 15 ? 'ruta de las 10:00 a. m. de hoy' : nowMin < 14 * 60 ? 'ruta de las 3:00 p. m. de hoy' : 'ruta de las 10:00 a. m. de mañana';
const stockState = (p) => { const n = avail(p.sku); return n === 0 ? ['Agotado', 'bad'] : n <= p.min ? [`Pocas unidades (${n})`, 'warn'] : [`Disponible (${n})`, 'ok']; };
const fitsVehicle = (p, marca, modelo, anio) => { if (p.fits === 'confirmar') return 'confirmar'; return p.fits.some(([b, m, a, z]) => b === marca && m === modelo && (!anio || (anio >= a && anio <= z))); };
let toastT; const toast = (t) => { const n = $('#toast'); n.textContent = t; n.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { n.hidden = true; }, 3400); };

// ---------- Fotos ilustrativas (SVG propio, sin imágenes externas) ----------
const zig = (x0, x1, yA, yB, step) => { const pts = []; for (let x = x0, i = 0; x <= x1; x += step, i++) pts.push(`${x},${i % 2 ? yB : yA}`); return pts.join(' '); };
const ART = {
  'FR-101': () => `<g transform="translate(0,-10)"><path class="d" d="M42 52 Q100 22 158 52 L153 66 Q100 40 47 66 Z"/><path class="m" d="M52 64 Q100 42 148 64 L142 84 Q100 66 58 84 Z"/></g><g transform="translate(0,28)"><path class="d" d="M42 52 Q100 22 158 52 L153 66 Q100 40 47 66 Z"/><path class="m" d="M52 64 Q100 42 148 64 L142 84 Q100 66 58 84 Z"/></g><rect class="a" x="146" y="46" width="14" height="6" rx="3"/>`,
  'FR-102': () => `<circle class="m" cx="100" cy="66" r="50"/><circle class="s" cx="100" cy="66" r="37" stroke-width="10" stroke-dasharray="3 8"/><circle class="d" cx="100" cy="66" r="22"/><circle class="m" cx="100" cy="66" r="8"/>${[0,72,144,216,288].map((a) => `<circle class="bg" cx="${(100 + 15 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(66 + 15 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="2.6"/>`).join('')}`,
  'MO-201': () => `<rect class="m" x="68" y="36" width="64" height="80" rx="9"/>${[78,90,102,114,126].map((x) => `<rect class="d" x="${x - 2}" y="58" width="3" height="54" rx="1.5" opacity=".35"/>`).join('')}<rect class="a" x="68" y="44" width="64" height="12"/><ellipse class="d" cx="100" cy="36" rx="32" ry="7"/><rect class="bg" x="82" y="72" width="36" height="22" rx="3" opacity=".85"/>`,
  'MO-202': () => `<rect class="s" x="38" y="32" width="124" height="74" rx="37" stroke-width="10"/><rect class="sm" x="38" y="32" width="124" height="74" rx="37" stroke-width="4" stroke-dasharray="3 3"/><circle class="m" cx="75" cy="69" r="25"/><circle class="d" cx="75" cy="69" r="9"/><circle class="a" cx="133" cy="69" r="14"/><circle class="d" cx="133" cy="69" r="5"/>`,
  'SU-301': () => `<ellipse class="d" cx="100" cy="22" rx="24" ry="6"/><rect class="m" x="96" y="22" width="8" height="40" rx="2"/><rect class="d" x="87" y="60" width="26" height="50" rx="5"/><polyline class="sa" stroke-width="5" points="76,32 124,40 76,48 124,56 76,64 124,72 76,80 124,88"/><circle class="m" cx="100" cy="114" r="7"/><circle class="bg" cx="100" cy="114" r="3"/>`,
  'SU-302': () => `<rect class="m" x="26" y="76" width="50" height="14" rx="7"/><rect class="d" x="60" y="70" width="62" height="26" rx="13"/><ellipse class="d" cx="122" cy="58" rx="15" ry="8"/><circle class="m" cx="122" cy="72" r="17"/><rect class="m" x="117" y="24" width="10" height="34" rx="2"/>${[30,36,42,48].map((y) => `<rect class="d" x="117" y="${y}" width="10" height="1.6" opacity=".6"/>`).join('')}`,
  'EL-401': () => `<rect class="m" x="62" y="26" width="16" height="14" rx="2"/><rect class="m" x="122" y="26" width="16" height="14" rx="2"/><rect class="d" x="48" y="38" width="104" height="78" rx="7"/><rect class="m" x="48" y="38" width="104" height="12" rx="5"/><rect class="a" x="62" y="62" width="76" height="34" rx="5"/><text class="t" x="100" y="85" text-anchor="middle">12V</text>`,
  'EL-402': () => `<rect class="d" x="124" y="34" width="30" height="12" rx="6"/><rect class="d" x="44" y="88" width="30" height="12" rx="6"/><circle class="m" cx="96" cy="68" r="42"/><circle class="s" cx="96" cy="68" r="31" stroke-width="7" stroke-dasharray="4 5"/><circle class="d" cx="96" cy="68" r="13"/><circle class="a" cx="96" cy="68" r="6"/><rect class="a" x="58" y="30" width="18" height="10" rx="2"/>`,
  'RE-501': () => `<rect class="d" x="38" y="28" width="124" height="90" rx="5"/><rect class="m" x="47" y="37" width="106" height="72"/><line class="s" x1="47" y1="73" x2="153" y2="73" stroke-width="72" stroke-dasharray="1.6 4"/><circle class="a" cx="150" cy="28" r="8"/><rect class="d" x="160" y="46" width="16" height="11" rx="4"/><rect class="d" x="24" y="90" width="16" height="11" rx="4"/>`,
  'RE-502': () => `<ellipse class="d" cx="100" cy="74" rx="48" ry="14"/><ellipse class="m" cx="100" cy="70" rx="48" ry="14"/><rect class="m" x="84" y="40" width="32" height="30"/><ellipse class="a" cx="100" cy="40" rx="20" ry="6"/><polyline class="sa" stroke-width="4" points="88,86 112,92 88,98 112,104 88,110"/>`,
  'FI-601': () => `<rect class="d" x="32" y="38" width="136" height="70" rx="10"/><rect class="m" x="40" y="46" width="120" height="54" rx="4"/><polyline class="s" stroke-width="2" points="${zig(42, 158, 48, 98, 6)}"/><rect class="a" x="32" y="38" width="22" height="70" rx="10" opacity=".9"/>`,
  'FI-602': () => `<rect class="d" x="40" y="62" width="30" height="14" rx="5"/><rect class="d" x="130" y="62" width="30" height="14" rx="5"/><rect class="m" x="66" y="48" width="68" height="42" rx="18"/><rect class="a" x="92" y="48" width="16" height="42"/><path class="sa" stroke-width="4" d="M78 106 H122 M113 99 L122 106 L113 113"/>`,
};
function photo(sku, small) {
  const box = el('div', {class:'ph', role:'img', 'aria-label': `Imagen ilustrativa de ${bySku(sku).name}`});
  box.innerHTML = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect class="bg" width="200" height="140"/><ellipse class="sh" cx="100" cy="126" rx="62" ry="7"/>${ART[sku]()}</svg>`;
  if (!small) box.append(el('span', {class:'tag'}, 'Imagen ilustrativa'));
  return small ? el('div', {class:'thumb'}, box) : box;
}

// ---------- Estado ----------
const state = {
  items: SEED.map((s) => ({...s, msgs: s.msgs.map((t) => ({from:'cliente', t})), status:'Nueva', respondedAt:null, quote:null, result:null, loss:null, autoAck: !!s.night})),
  sel: 'S-101', filter: 'Todos', user: null, cart: [], orders: SEED_ORDERS.map((o) => ({...o})), tCat: 'Todos', faqTopic: 'Todas', pending: null,
};

// ---------- Precios ----------
const isTaller = () => state.user && state.user.type === 'taller';
const unitPrice = (p, qty, taller = isTaller()) => taller && qty >= VOL_QTY ? Math.round(p.price * (1 - VOL_DISC)) : p.price;
function totals(lines = state.cart) {
  const sub = lines.reduce((s, l) => s + unitPrice(bySku(l.sku), l.qty) * l.qty, 0), list = lines.reduce((s, l) => s + bySku(l.sku).price * l.qty, 0);
  const ship = lines.length ? (isTaller() ? 0 : SHIP_PART) : 0;
  return {sub, save: list - sub, ship, total: sub + ship};
}

// ---------- Carrito ----------
function addToCart(sku, qty = 1) {
  const p = bySku(sku); if (!p) return;
  const l = state.cart.find((x) => x.sku === sku);
  if (l) l.qty += qty; else state.cart.push({sku, qty});
  toast(`${qty} x ${p.name} agregado${qty > 1 ? 's' : ''} al carrito`);
  renderCartAll();
}
function setQty(sku, qty) { const l = state.cart.find((x) => x.sku === sku); if (!l) return; l.qty = Math.max(0, qty); state.cart = state.cart.filter((x) => x.qty > 0); renderCartAll(); }
function cartLines(compact) {
  if (!state.cart.length) return [el('p', {class:'muted small', style:'padding:14px 0'}, 'Tu carrito está vacío.')];
  return state.cart.map((l) => {
    const p = bySku(l.sku), u = unitPrice(p, l.qty), over = l.qty > avail(p.sku);
    return el('div', {class:'line'}, photo(p.sku, true),
      el('div', {}, el('div', {style:'font-weight:600;font-size:14px;line-height:1.2'}, p.name), el('div', {class:'small muted'}, `${p.sku} · ${cop(u)} c/u${u < p.price ? ' (precio taller)' : ''}`),
        over ? el('div', {class:'small', style:'color:var(--warn)'}, `Solo hay ${avail(p.sku)} disponibles; el resto llega en ${p.repo} días`) : null,
        el('div', {class:'q'}, el('button', {type:'button', 'aria-label':`Quitar una unidad de ${p.name}`, onclick: () => setQty(p.sku, l.qty - 1)}, '−'), el('span', {class:'mono', style:'min-width:24px;text-align:center'}, String(l.qty)), el('button', {type:'button', 'aria-label':`Agregar una unidad de ${p.name}`, onclick: () => setQty(p.sku, l.qty + 1)}, '+'))),
      el('b', {style:'font-variant-numeric:tabular-nums'}, cop(u * l.qty)));
  });
}
function summary() {
  const t = totals();
  return el('div', {style:'display:grid;gap:4px'},
    el('div', {class:'kv'}, el('span', {}, 'Subtotal'), el('b', {}, cop(t.sub))),
    t.save ? el('div', {class:'kv', style:'color:var(--ok)'}, el('span', {}, 'Ahorro por volumen'), el('b', {}, '−' + cop(t.save))) : null,
    el('div', {class:'kv'}, el('span', {}, 'Domicilio'), el('b', {}, t.ship ? cop(t.ship) : 'Sin costo')),
    el('div', {class:'kv', style:'font-size:17px;margin-top:4px'}, el('span', {}, 'Total (IVA incluido)'), el('b', {}, cop(t.total))),
    el('div', {class:'small muted'}, `Entrega en la ${route()}.`));
}
function renderCartAll() {
  $('#cart-count').textContent = String(state.cart.reduce((s, l) => s + l.qty, 0));
  $('#drawer-body').replaceChildren(...cartLines());
  $('#drawer-foot').replaceChildren(...(state.cart.length ? [summary(), el('button', {class:'btn btn-primary btn-block', style:'margin-top:10px', onclick: () => { closeDrawer(); checkout(); }}, state.user ? 'Ir a pagar' : 'Ingresar y pagar')] : [el('a', {class:'btn btn-block', href: isTaller() ? '#talleres' : '#particulares', onclick: closeDrawer}, 'Ver productos')]));
  renderTaller();
}
const openDrawer = () => { $('#scrim').hidden = false; $('#drawer').hidden = false; $('#drawer-x').focus(); };
const closeDrawer = () => { $('#drawer').hidden = true; if ($('#modal').hidden) $('#scrim').hidden = true; };

// ---------- Modal ----------
function openModal(title, nodes) { $('#modal-title').textContent = title; $('#modal-body').replaceChildren(...nodes); $('#scrim').hidden = false; $('#modal').hidden = false; const f = $('#modal-body').querySelector('input, button, select'); if (f) f.focus(); }
function closeModal() { $('#modal').hidden = true; if ($('#drawer').hidden) $('#scrim').hidden = true; }

// ---------- Sesión: ingreso, registro y verificación en dos pasos ----------
function loginModal(then, mode = 'login') {
  state.pending = then || state.pending;
  const seg = el('div', {class:'seg', role:'group', 'aria-label':'Ingresar o crear cuenta'},
    el('button', {type:'button', 'aria-pressed': String(mode === 'login'), onclick: () => loginModal(null, 'login')}, 'Ingresar'),
    el('button', {type:'button', 'aria-pressed': String(mode === 'signup'), onclick: () => loginModal(null, 'signup')}, 'Crear cuenta'));
  const note = el('div', {class:'alert alert-steel'}, 'Prototipo: no uses tus contraseñas reales. En producción: contraseñas cifradas, verificación en dos pasos y bloqueo tras intentos fallidos.');
  if (mode === 'login') {
    const email = el('input', {id:'li-email', type:'email', autocomplete:'off', placeholder:'correo@ejemplo.com'}), pass = el('input', {id:'li-pass', type:'password', autocomplete:'off', placeholder:'Contraseña'});
    const err = el('div');
    const form = el('form', {style:'display:grid;gap:12px', onsubmit: (e) => { e.preventDefault(); const u = DEMO_USERS[email.value.trim().toLowerCase()]; if (!u || pass.value.length < 4) { err.replaceChildren(el('div', {class:'alert alert-bad'}, 'Correo o contraseña incorrectos. Prueba con una cuenta de demostración.')); return; } verifyModal({...u, email: email.value.trim().toLowerCase()}); }},
      el('label', {class:'f', for:'li-email'}, 'Correo', email), el('label', {class:'f', for:'li-pass'}, 'Contraseña', pass), err,
      el('button', {class:'btn btn-primary', type:'submit'}, 'Continuar'));
    const demo = (mail) => () => { email.value = mail; pass.value = 'demo1234'; };
    openModal('Ingresa a tu cuenta', [seg, form,
      el('div', {style:'display:grid;gap:6px'}, el('span', {class:'small muted'}, 'Cuentas de demostración:'),
        el('div', {class:'actions'}, el('button', {class:'btn btn-sm', type:'button', onclick: demo('taller@example.invalid')}, 'Taller Demo A (crédito)'), el('button', {class:'btn btn-sm', type:'button', onclick: demo('cliente@example.invalid')}, 'Contacto Demo C · particular'))),
      note]);
  } else {
    let type = 'particular';
    const nit = el('label', {class:'f', for:'su-nit', hidden:true}, 'NIT del taller', el('input', {id:'su-nit', autocomplete:'off', placeholder:'900.000.000-0'}));
    const typeSeg = el('div', {class:'seg', role:'group', 'aria-label':'Tipo de cliente'});
    const drawType = () => { typeSeg.replaceChildren(...['particular', 'taller'].map((t) => el('button', {type:'button', 'aria-pressed': String(type === t), onclick: () => { type = t; nit.hidden = t !== 'taller'; drawType(); }}, t === 'taller' ? 'Soy taller' : 'Soy particular'))); };
    drawType();
    const name = el('input', {id:'su-name', autocomplete:'off'}), mail = el('input', {id:'su-mail', type:'email', autocomplete:'off'}), cel = el('input', {id:'su-cel', type:'tel', autocomplete:'off', placeholder:'300 000 0000'}), pass = el('input', {id:'su-pass', type:'password', autocomplete:'off'});
    const auth = el('input', {id:'su-auth', type:'checkbox'}), err = el('div');
    const form = el('form', {style:'display:grid;gap:12px', onsubmit: (e) => { e.preventDefault();
      if (!name.value.trim() || !mail.value.includes('@') || pass.value.length < 8) { err.replaceChildren(el('div', {class:'alert alert-bad'}, 'Completa nombre, correo y una contraseña de al menos 8 caracteres.')); return; }
      if (!auth.checked) { err.replaceChildren(el('div', {class:'alert alert-bad'}, 'Para crear la cuenta necesitamos tu autorización de tratamiento de datos.')); return; }
      verifyModal({type, client:null, name: name.value.trim(), contact: name.value.trim().split(' ')[0], email: mail.value.trim(), credit:false, isNew:true}); }},
      typeSeg, el('label', {class:'f', for:'su-name'}, type === 'taller' ? 'Nombre del taller o contacto' : 'Nombre completo', name), nit,
      el('label', {class:'f', for:'su-mail'}, 'Correo', mail), el('label', {class:'f', for:'su-cel'}, 'Celular (para el código y avisos de entrega)', cel),
      el('label', {class:'f', for:'su-pass'}, 'Contraseña (mínimo 8 caracteres)', pass),
      el('label', {class:'check', for:'su-auth'}, auth, el('span', {}, 'Autorizo a Carsystem a tratar mis datos para atender cotizaciones, pedidos y garantías (Ley 1581 de 2012).')), err,
      el('button', {class:'btn btn-primary', type:'submit'}, 'Crear cuenta'));
    openModal('Crea tu cuenta', [seg, form, note]);
  }
}
function verifyModal(u) {
  const code = el('input', {id:'v-code', inputmode:'numeric', autocomplete:'one-time-code', maxlength:'6', placeholder:'000000', style:'letter-spacing:.3em;font-family:var(--mono);font-size:20px;text-align:center'}), err = el('div');
  openModal('Verificación en dos pasos', [
    el('p', {}, 'Enviamos un código de 6 dígitos por WhatsApp a tu celular registrado.'),
    el('div', {class:'alert alert-steel'}, `Demostración: el código es ${DEMO_CODE}.`),
    el('form', {style:'display:grid;gap:12px', onsubmit: (e) => { e.preventDefault(); if (code.value.trim() !== DEMO_CODE) { err.replaceChildren(el('div', {class:'alert alert-bad'}, 'El código no coincide. Revisa e intenta de nuevo.')); return; } signIn(u); }},
      el('label', {class:'f', for:'v-code'}, 'Código', code), err, el('button', {class:'btn btn-primary', type:'submit'}, 'Verificar e ingresar'))]);
}
function signIn(u) {
  state.user = u; closeModal();
  toast(`Hola, ${u.contact}. ${u.isNew && u.type === 'taller' ? 'Un asesor verificará tu NIT para activar precios de taller.' : 'Sesión iniciada.'}`);
  if (u.type === 'particular' && u.vehicle) { const [b, m, y] = u.vehicle; $('#f-marca').value = b; fillModels(); $('#f-modelo').value = m; $('#f-anio').value = String(y); }
  if (u.type === 'taller' && !location.hash.includes('talleres')) location.hash = '#talleres';
  renderUser(); renderAll();
  const next = state.pending; state.pending = null; if (next) next();
}
function signOut() { state.user = null; renderUser(); renderAll(); toast('Cerraste sesión.'); }
function renderUser() {
  const b = $('#btn-user');
  b.textContent = state.user ? `${state.user.contact} · Salir` : 'Ingresar';
  b.setAttribute('aria-label', state.user ? `Sesión de ${state.user.name}. Cerrar sesión` : 'Ingresar o crear cuenta');
}

// ---------- Pago (pasarela simulada) ----------
function checkout() {
  if (!state.cart.length) { toast('Agrega productos al carrito primero.'); return; }
  if (!state.user) { loginModal(checkout); return; }
  const t = totals(), u = state.user, credit = u.type === 'taller' && u.credit, avail = credit ? u.limit - u.used : 0;
  const methods = [
    credit ? ['credito', 'Crédito 30 días', `Cupo disponible ${cop(avail)}`, t.total <= avail] : null,
    ['pse', 'PSE · débito desde tu banco', 'Pagas en la página de tu banco', true],
    ['tarjeta', 'Tarjeta débito o crédito', 'En la pasarela certificada; no guardamos tu tarjeta', true],
    ['billetera', 'Billetera digital', 'Pago desde la app de tu billetera en el celular', true],
  ].filter(Boolean);
  let chosen = methods.find((m) => m[3])[0];
  const list = el('div', {class:'pay', role:'radiogroup', 'aria-label':'Método de pago'}, ...methods.map(([id, label, sub, ok]) => {
    const r = el('input', {type:'radio', name:'pm', value:id, id:'pm-' + id, checked: id === chosen, disabled: !ok, onchange: () => { chosen = id; payBtn.textContent = payLabel(); }});
    return el('label', {for:'pm-' + id}, r, el('span', {}, el('b', {}, label), el('small', {}, ok ? sub : 'El total supera tu cupo disponible')));
  }));
  const payLabel = () => chosen === 'credito' ? 'Confirmar pedido a crédito' : `Pagar ${cop(t.total)}`;
  const payBtn = el('button', {class:'btn btn-primary btn-block', onclick: () => gateway(chosen, t)}, payLabel());
  openModal('Confirmar y pagar', [
    el('div', {class:'steps'}, el('span', {class:'on'}, '1. Revisión'), el('span', {class:'on'}, '2. Pago'), el('span', {}, '3. Confirmación')),
    el('div', {}, ...state.cart.map((l) => { const p = bySku(l.sku); return el('div', {class:'kv small', style:'padding:3px 0'}, el('span', {}, `${l.qty} x ${p.name}`), el('b', {}, cop(unitPrice(p, l.qty) * l.qty))); })),
    summary(),
    el('div', {class:'small muted'}, `Factura electrónica a ${u.email}.`),
    list,
    payBtn]);
}
function gateway(method, t) {
  const label = {credito:'Crédito 30 días', pse:'PSE', tarjeta:'Tarjeta', billetera:'Billetera digital'}[method];
  openModal('Procesando pago', [
    el('div', {class:'steps'}, el('span', {class:'on'}, '1. Revisión'), el('span', {class:'on'}, '2. Pago'), el('span', {}, '3. Confirmación')),
    el('div', {class:'gateway'}, el('div', {class:'spinner', 'aria-hidden':'true'}), el('b', {}, method === 'credito' ? 'Validando cupo de crédito…' : `Conectando con la pasarela de pago (${label})…`), el('span', {class:'small muted'}, 'Simulación: no se cobra nada ni se piden datos de pago.'))]);
  setTimeout(() => confirmOrder(method, label, t), 1400);
}
function confirmOrder(method, label, t) {
  const u = state.user, id = 'W-' + String(1001 + state.orders.filter((o) => o.channel === 'Web').length);
  const order = {id, client: u.client, user: u.email, date:'9 nov 2026', lines: state.cart.map((l) => ({...l})), total: t.total, status:0, pay: label, channel:'Web', route: route()};
  state.orders.unshift(order);
  const short = order.lines.filter((l) => moveUnits(l.sku, l.qty, 'Vendido', id, 'Pedido web pagado') < l.qty);
  if (short.length) order.backorder = short.map((l) => l.sku);
  if (method === 'credito') u.used += t.total;
  state.items.unshift({id:'S-' + (300 + state.items.length), ch:'Web', client: u.client, who: u.name, origin:'Pedido web', cmp:'WEB', motive:'Pedido pagado', arrived: nowMin, order: id, sku: order.lines[0].sku, qty: order.lines[0].qty,
    msgs:[{from:'cliente', t:`Pedido ${id}: ${order.lines.map((l) => `${l.qty} x ${bySku(l.sku).name}`).join(', ')}. Total ${cop(t.total)} · ${label}.`}], status:'Pedido', respondedAt:null, quote:{value:t.total}, result:null, loss:null});
  state.cart = [];
  openModal('Pedido confirmado', [
    el('div', {class:'steps'}, el('span', {class:'on'}, '1. Revisión'), el('span', {class:'on'}, '2. Pago'), el('span', {class:'on'}, '3. Confirmación')),
    el('div', {class:'alert alert-ok'}, `Pedido ${id} ${method === 'credito' ? 'cargado a tu crédito' : 'pagado'} por ${cop(t.total)}.`),
    el('p', {}, `Sale en la ${order.route}. Te avisamos por WhatsApp cuando esté en alistamiento, en ruta y entregado.`),
    el('p', {class:'small muted'}, `Factura electrónica enviada a ${u.email} (simulado).`),
    el('div', {class:'actions'}, el('button', {class:'btn btn-primary', onclick: () => { closeModal(); location.hash = u.type === 'taller' ? '#talleres' : '#particulares'; }}, u.type === 'taller' ? 'Ver mis pedidos' : 'Listo'))]);
  renderCartAll(); renderInbox(); renderKpis(); renderParticularOrders();
}
const STAGES = ['Pagado', 'En alistamiento', 'En ruta', 'Entregado'];
function tracker(o) { return el('div', {class:'track', 'aria-label':`Estado: ${STAGES[o.status]}`}, ...STAGES.map((s, i) => el('span', {class: i <= o.status ? 'on' : ''}, s))); }

// ---------- TALLERES ----------
function renderTaller() {
  const u = state.user, taller = isTaller();
  $('#t-welcome').replaceChildren(...(taller
    ? [el('div', {}, el('h1', {id:'h-talleres'}, `Hola, ${u.name}`), el('p', {class:'muted small'}, `${u.credit ? 'Crédito 30 días activo' : 'Pago de contado'} · Entrega en la ${route()}`)), el('span', {class:'chip chip-ok'}, 'Precios de taller activos')]
    : [el('div', {}, el('h1', {id:'h-talleres'}, 'Portal de talleres'), el('p', {class:'muted small'}, 'Ingresa para ver precios de taller, usar tu crédito y seguir tus pedidos.')), el('div', {class:'actions'}, el('button', {class:'btn btn-primary', onclick: () => loginModal()}, 'Ingresar'), el('button', {class:'btn', onclick: () => loginModal(null, 'signup')}, 'Solicitar cuenta de taller'))]));
  // catálogo denso
  const cats = ['Todos', 'Frenos', 'Motor', 'Suspensión', 'Eléctrico', 'Refrigeración', 'Filtros'];
  $('#t-pills').replaceChildren(...cats.map((c) => el('button', {type:'button', 'aria-pressed': String(state.tCat === c), onclick: () => { state.tCat = c; renderTaller(); }}, c)));
  const rows = PRODUCTS.filter((p) => state.tCat === 'Todos' || p.cat === state.tCat);
  $('#t-table').replaceChildren(
    el('thead', {}, el('tr', {}, el('th', {}, 'Producto'), el('th', {}, 'Compatibilidad'), el('th', {}, 'Stock'), el('th', {class:'n'}, 'Lista'), el('th', {class:'n'}, `Taller ${VOL_QTY}+`), el('th', {class:'n'}, 'Cant.'), el('th', {}, ''))),
    el('tbody', {}, ...rows.map((p) => {
      const [txt, tone] = stockState(p), qty = el('input', {class:'qty', type:'number', min:'1', value: String(VOL_QTY), 'aria-label':`Cantidad de ${p.name}`});
      return el('tr', {},
        el('td', {}, el('div', {class:'prodcell'}, photo(p.sku, true), el('div', {}, el('b', {style:'font-size:14px'}, p.name), el('div', {class:'mono muted'}, `${p.sku} · ${p.brand}`)))),
        el('td', {class:'small muted', style:'min-width:200px'}, p.compat),
        el('td', {}, el('span', {class:`chip chip-${tone}`}, txt)),
        el('td', {class:'n'}, cop(p.price)),
        el('td', {class:'n', style: taller ? 'font-weight:700' : 'color:var(--ink-2)'}, taller ? cop(unitPrice(p, VOL_QTY, true)) : 'Ingresa'),
        el('td', {class:'n'}, qty),
        el('td', {}, el('button', {class:'btn btn-sm btn-primary', onclick: () => addToCart(p.sku, Math.max(1, Number(qty.value) || 1))}, 'Agregar')));
    })));
  // carrito lateral
  $('#t-cart').replaceChildren(el('h2', {style:'font-size:20px;margin-bottom:4px'}, 'Tu pedido'), ...cartLines(), state.cart.length ? el('div', {style:'margin-top:10px;display:grid;gap:10px'}, summary(), el('button', {class:'btn btn-primary btn-block', onclick: checkout}, taller ? 'Confirmar y pagar' : 'Ingresar y pagar')) : null);
  // cuenta
  if (taller) {
    const used = u.used || 0, lim = u.limit || 0;
    $('#t-account').replaceChildren(el('h2', {style:'font-size:20px;margin-bottom:8px'}, 'Tu cuenta'),
      u.credit ? el('div', {style:'display:grid;gap:6px'}, el('div', {class:'kv'}, el('span', {}, 'Cupo disponible'), el('b', {}, cop(lim - used))), el('div', {class:'meter', 'aria-hidden':'true'}, el('i', {style:`width:${Math.min(100, used / lim * 100)}%`})), el('div', {class:'small muted'}, `Usado ${cop(used)} de ${cop(lim)} (cupo de ejemplo)`)) : el('p', {class:'small muted'}, 'Pago de contado. Pide estudio de crédito a tu asesor.'),
      el('div', {class:'small', style:'margin-top:10px'}, 'Tu asesor: ', el('b', {}, 'Asesor Demo B'), ' · ruta de los martes y jueves'),
      el('div', {class:'actions', style:'margin-top:10px'}, el('a', {class:'btn btn-sm', href:'#faq'}, 'Preguntas frecuentes'), el('button', {class:'btn btn-sm', onclick: () => { advisorChat('Portal de talleres'); location.hash = '#particulares'; }}, 'Hablar con mi asesor')));
  } else $('#t-account').replaceChildren(el('h2', {style:'font-size:20px;margin-bottom:6px'}, 'Beneficios para talleres'), el('ul', {class:'small', style:'margin:0;padding-left:18px;display:grid;gap:4px'}, el('li', {}, 'Pedido por referencia sin esperar cotización'), el('li', {}, 'Precio por volumen desde 4 unidades'), el('li', {}, 'Crédito para clientes aprobados'), el('li', {}, 'Seguimiento y factura electrónica')));
  // pedidos
  const mine = taller ? state.orders.filter((o) => (u.client && o.client === u.client) || o.user === u.email) : [];
  $('#t-orders').replaceChildren(el('h2', {style:'font-size:20px;margin-bottom:4px'}, 'Mis pedidos'),
    ...(taller ? (mine.length ? mine.slice(0, 5).map((o) => el('div', {class:'order'},
      el('div', {class:'order-top'}, el('b', {}, `${o.id} · ${o.date}`), el('span', {class:'mono'}, cop(o.total))),
      el('div', {class:'small muted'}, o.lines.map((l) => `${l.qty} x ${bySku(l.sku).name}`).join(', ')), tracker(o),
      el('div', {class:'actions', style:'margin-top:6px'},
        el('button', {class:'btn btn-sm', onclick: () => { o.lines.forEach((l) => addToCart(l.sku, l.qty)); }}, 'Volver a pedir'),
        o.status < 3 ? el('button', {class:'linkbtn small', onclick: () => advanceOrder(o)}, 'Avanzar estado (demo)') : el('span', {class:'small muted'}, 'Factura electrónica enviada')))) : [el('p', {class:'small muted'}, 'Aún no tienes pedidos.')])
      : [el('p', {class:'small muted'}, 'Ingresa para ver tus pedidos y repetir compras anteriores.')]));
}
function renderQuickOrder() {
  $('#sku-list').replaceChildren(...PRODUCTS.map((p) => el('option', {value:`${p.sku} · ${p.name}`})));
  $('#qo-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#qo-sku').value.trim().toLowerCase(), q = Math.max(1, Number($('#qo-qty').value) || 1);
    const p = PRODUCTS.find((x) => v.startsWith(x.sku.toLowerCase())) || PRODUCTS.find((x) => x.name.toLowerCase().includes(v) && v.length > 2);
    if (!p) { toast('No encontramos esa referencia. Revisa el código o habla con tu asesor.'); return; }
    addToCart(p.sku, q); $('#qo-sku').value = '';
  });
}

// ---------- PARTICULARES ----------
function fillModels() { const fm = $('#f-marca'), fo = $('#f-modelo'); fo.replaceChildren(el('option', {value:''}, fm.value ? 'Todos' : 'Elige marca'), ...(VEHICLES[fm.value] || []).map((m) => el('option', {}, m))); fo.disabled = !fm.value; }
function fillFinder() {
  const fm = $('#f-marca'), fa = $('#f-anio');
  fm.replaceChildren(el('option', {value:''}, 'Todas'), ...Object.keys(VEHICLES).map((b) => el('option', {}, b)));
  fa.replaceChildren(el('option', {value:''}, 'Cualquiera'), ...Array.from({length: 17}, (_, i) => el('option', {}, String(2023 - i))));
  fm.value = 'Renault'; fillModels(); $('#f-modelo').value = 'Sandero'; fa.value = '2016';
  fm.addEventListener('change', () => { fillModels(); renderProducts(); });
  [$('#f-modelo'), fa, $('#f-cat')].forEach((n) => n.addEventListener('change', renderProducts));
}
function renderProducts() {
  const marca = $('#f-marca').value, modelo = $('#f-modelo').value, anio = Number($('#f-anio').value) || null, cat = $('#f-cat').value;
  const list = PRODUCTS.filter((p) => (!cat || p.cat === cat) && (!marca || !modelo || fitsVehicle(p, marca, modelo, anio)));
  const veh = marca && modelo ? `${marca} ${modelo}${anio ? ' ' + anio : ''}` : null;
  $('#results-title').textContent = veh ? `Repuestos para tu ${veh}` : 'Busca por tu vehículo';
  $('#results-sub').textContent = `${list.length} de ${PRODUCTS.length} referencias · domicilio ${cop(SHIP_PART)} · disponibilidad según conteo del 30 de septiembre`;
  const box = $('#products');
  if (!list.length) { box.replaceChildren(el('div', {class:'card empty'}, el('p', {style:'margin-bottom:10px'}, `Aún no tenemos referencias en línea para ${veh}.`), el('button', {class:'btn btn-primary', onclick: () => advisorChat(`Busca repuesto para ${veh}`)}, 'Pedir ayuda a un asesor'))); return; }
  box.replaceChildren(...list.map((p) => {
    const [txt, tone] = stockState(p), fit = veh ? fitsVehicle(p, marca, modelo, anio) : null;
    return el('article', {class:'card prod'}, photo(p.sku),
      el('div', {class:'prod-top'}, el('span', {class:'mono muted'}, p.sku), el('span', {class:`chip chip-${tone}`}, txt)),
      el('h3', {}, p.name),
      el('div', {class:'muted small'}, `${p.brand} · ${p.spec} · garantía ${p.warranty} meses`),
      el('div', {class:'price'}, cop(p.price)),
      el('div', {class:'compat'}, fit === 'confirmar' ? 'Depende de la polaridad y el borne: un asesor lo confirma antes del despacho.' : `Sirve para: ${p.compat}`),
      el('div', {class:'actions'}, el('button', {class:'btn btn-primary', onclick: () => addToCart(p.sku, 1)}, 'Agregar al carrito'), el('button', {class:'btn', onclick: () => advisorChat(`${p.name} (${p.sku}) para ${veh || 'mi carro'}`)}, 'Preguntar a un asesor')));
  }));
}
function renderParticularOrders() { /* los pedidos del particular se ven en el modal de confirmación y en la bandeja */ }

// Asistente
const chat = {data:{}, human:false, context:''};
const bot = (t) => { $('#chat-body').append(el('div', {class:'msg bot'}, t)); $('#chat-body').scrollTop = 1e6; };
const me = (t) => { $('#chat-body').append(el('div', {class:'msg me'}, t)); $('#chat-body').scrollTop = 1e6; };
const sys = (t) => { $('#chat-body').append(el('div', {class:'msg sys'}, t)); $('#chat-body').scrollTop = 1e6; };
const human = (who, t) => { $('#chat-body').append(el('div', {class:'msg human'}, el('b', {}, `${who} · asesora Carsystem`), t)); $('#chat-body').scrollTop = 1e6; };
const opts = (list) => $('#chat-opts').replaceChildren(...list.map(([label, fn, cls]) => el('button', {class:'btn ' + (cls || ''), type:'button', onclick: () => { me(label); fn(); }}, label)));
function chatStart() {
  chat.data = {}; chat.human = false; $('#chat-body').replaceChildren();
  $('#h-chat').textContent = 'Asistente Carsystem'; $('#chat-sub').textContent = 'Te guía en 4 preguntas';
  $('#chat-status').textContent = isOpen() ? 'Asesores en línea' : 'Fuera de horario';
  $('#chat-status').className = 'chip ' + (isOpen() ? 'chip-ok' : 'chip-warn');
  const u = state.user;
  bot(u && u.type === 'particular' ? `¡Hola, ${u.contact}!` : '¡Hola! Soy el asistente de Carsystem.');
  bot(isOpen() ? 'Te ayudo a encontrar la pieza y, si quieres, te paso con una persona en cualquier momento.' : 'Estamos cerrados (abrimos a las 8:00 a. m.), pero dejemos lista tu solicitud para que mañana no tengas que repetirla.');
  if (u && u.vehicle) { const [b, m, y] = u.vehicle; chat.data = {marca:b, modelo:m, anio:y}; bot(`¿Es para tu ${b} ${m} ${y}?`); opts([['Sí, para ese', askSys], ['Otro vehículo', askBrand], ['Hablar con un asesor', () => advisorChat('Desde el asistente'), 'btn-steel']]); return; }
  askBrand();
}
function askBrand() { bot('¿De qué marca es tu vehículo?'); opts([...Object.keys(VEHICLES).map((b) => [b, () => { chat.data.marca = b; askModel(); }]), ['Hablar con un asesor', () => advisorChat('Desde el asistente'), 'btn-steel']]); }
function askModel() { bot('¿Qué modelo?'); opts(VEHICLES[chat.data.marca].map((m) => [m, () => { chat.data.modelo = m; askYear(); }])); }
function askYear() { bot('¿De qué año?'); opts(['2012', '2015', '2016', '2018', '2019', '2020', '2022'].map((y) => [y, () => { chat.data.anio = Number(y); askSys(); }])); }
function askSys() { bot('¿Qué necesitas cambiar o qué notas raro?'); opts([['Frenos (ruido o vibración)', () => { chat.data.cat = 'Frenos'; suggest(); }], ['Motor', () => { chat.data.cat = 'Motor'; suggest(); }], ['Suspensión (golpes)', () => { chat.data.cat = 'Suspensión'; suggest(); }], ['No enciende o batería', () => { chat.data.cat = 'Eléctrico'; suggest(); }], ['Se recalienta', () => { chat.data.cat = 'Refrigeración'; suggest(); }], ['Mantenimiento: filtros', () => { chat.data.cat = 'Filtros'; suggest(); }], ['No sé, prefiero un asesor', () => advisorChat('No sabe qué necesita'), 'btn-steel']]); }
function suggest() {
  const {marca, modelo, anio, cat} = chat.data, veh = `${marca} ${modelo} ${anio}`;
  chat.context = `${veh} · ${cat}`;
  const hits = PRODUCTS.filter((p) => p.cat === cat && fitsVehicle(p, marca, modelo, anio));
  if (!hits.length) { bot(`No tengo en línea una referencia de ${cat.toLowerCase()} para tu ${veh}. Un asesor puede buscarla en los catálogos de proveedores.`); opts([['Hablar con un asesor', () => advisorChat(chat.context), 'btn-steel'], ['Empezar de nuevo', chatStart]]); return; }
  hits.forEach((p) => bot(`${p.fits === 'confirmar' ? 'Posible' : 'Compatible'}: ${p.name} (${p.sku}), ${cop(p.price)}. ${stockState(p)[0]}.`));
  $('#f-marca').value = marca; fillModels(); $('#f-modelo').value = modelo; $('#f-anio').value = String(anio); $('#f-cat').value = cat; renderProducts();
  bot('Te dejé esas referencias abajo, con foto y precio. ¿Qué quieres hacer?');
  opts([...hits.slice(0, 2).map((p) => [`Agregar ${p.sku} al carrito`, () => { addToCart(p.sku, 1); bot(`Listo. El domicilio es de ${cop(SHIP_PART)} y llega en la ${route()}.`); }]), ['Confirmar con un asesor', () => advisorChat(chat.context), 'btn-steel'], ['Empezar de nuevo', chatStart]]);
}
// Asesor real (chat en vivo simulado)
function advisorChat(context) {
  if (location.hash !== '#particulares') location.hash = '#particulares';
  const ctx = context || chat.context || 'Consulta general', u = state.user;
  chat.human = true;
  $('#h-chat').textContent = 'Chat con un asesor'; $('#chat-sub').textContent = 'Una persona del equipo Carsystem';
  const item = {id:'S-' + (400 + state.items.length), ch:'Chat web', client: u && u.client ? u.client : null, who: u ? u.name : null, origin:'Sitio web', cmp:'WEB', motive:'Chat con asesor', arrived: nowMin, sku: null, qty:1, veh: chat.data.marca ? `${chat.data.marca} ${chat.data.modelo} ${chat.data.anio}` : (u && u.vehicle ? u.vehicle.join(' ') : null),
    msgs:[{from:'cliente', t:`Pide hablar con un asesor. Contexto del asistente: ${ctx}.`}], status:'Nueva', respondedAt:null, quote:null, result:null, loss:null, autoAck: !isOpen()};
  state.items.unshift(item); renderInbox(); renderKpis();
  sys('Te estamos conectando con un asesor. Le pasamos lo que ya le contaste al asistente.');
  if (!isOpen()) {
    $('#chat-status').textContent = 'Fuera de horario'; $('#chat-status').className = 'chip chip-warn';
    bot('Ahora no hay asesores conectados. ¿Quieres que te llamen mañana?');
    opts([['8:00 a 10:00 a. m.', () => callback('8:00 a 10:00 a. m.')], ['10:00 a. m. a 12:00 m.', () => callback('10:00 a. m. a 12:00 m.')], ['Prefiero WhatsApp', () => bot('Escríbenos al WhatsApp de Carsystem; tu caso ya quedó registrado y te responden desde las 8:00 a. m.')]]);
    return;
  }
  const who = ADVISORS[0];
  $('#chat-status').textContent = `${who} en línea`; $('#chat-status').className = 'chip chip-ok';
  setTimeout(() => {
    sys(`${who} se unió a la conversación`);
    human(who, `Hola${u ? ', ' + u.contact : ''}, soy ${who}. Veo que me escribes por: ${ctx}. Ya reviso disponibilidad en bodega para confirmarte.`);
    item.respondedAt = nowMin + 1; item.status = 'Cotizada'; item.msgs.push({from:'asesor', t:`${who}: saludo y revisión de disponibilidad.`}); renderInbox(); renderKpis();
    const input = el('input', {class:'inp', id:'chat-in', placeholder:'Escribe tu mensaje', autocomplete:'off', 'aria-label':'Mensaje para el asesor'});
    let turn = 0;
    $('#chat-opts').replaceChildren(el('form', {onsubmit: (e) => { e.preventDefault(); const v = input.value.trim(); if (!v) return; me(v); input.value = ''; item.msgs.push({from:'cliente', t:v});
      const replies = [`Confirmado: está disponible en bodega y te puede llegar en la ${route()}. ¿Te lo agrego al carrito para que pagues en línea, o prefieres que te envíe el enlace de pago por WhatsApp?`, 'Perfecto. Cualquier duda con la instalación me escribes aquí mismo; tu conversación queda guardada.', 'Con gusto. Que tengas buen día.'];
      setTimeout(() => human(who, replies.at(Math.min(turn++, replies.length - 1))), 700); }}, input, el('button', {class:'btn btn-primary', type:'submit'}, 'Enviar')), el('button', {class:'btn btn-sm', type:'button', onclick: chatStart}, 'Volver al asistente'));
    input.focus();
  }, 1200);
}
function callback(slot) { bot(`Listo: un asesor te llama mañana entre ${slot}. Tu caso ya quedó en la bandeja con tu vehículo.`); opts([['Empezar de nuevo', chatStart]]); toast('Llamada agendada (simulado).'); }
function renderWays() {
  const open = isOpen(), on = $('#adv-online');
  on.className = 'online' + (open ? '' : ' off'); on.querySelector('span').textContent = open ? `${ADVISORS.join(' y ')} en línea · espera aprox. 3 min` : 'Cerrado · abrimos a las 8:00 a. m.';
  const icon = (d) => { const s = el('div', {class:'ic', 'aria-hidden':'true'}); s.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`; return s; };
  $('#ways').replaceChildren(
    el('div', {class:'card way'}, icon('<path d="M21 12a8 8 0 0 1-11.7 7.1L4 20l1-4.9A8 8 0 1 1 21 12z"/>'), el('div', {}, el('b', {}, 'Chat en vivo'), el('span', {class:'small muted'}, open ? 'Te atiende una persona aquí mismo' : 'Deja tu caso y te llamamos')), el('button', {class:'btn btn-steel btn-sm', onclick: () => advisorChat()}, open ? 'Chatear' : 'Agendar')),
    el('div', {class:'card way'}, icon('<path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6L3 21z"/><path d="M9 10c.5 2 2 3.5 4 4l1.2-1.2 2 .8-.5 2c-3.6 0-7.5-3.9-7.5-7.5l2-.5.8 2L9 10z"/>'), el('div', {}, el('b', {}, 'WhatsApp'), el('span', {class:'small muted'}, CONFIG.whatsapp ? 'Atención por WhatsApp' : 'Número pendiente de configurar')), el('button', {class:'btn btn-sm', onclick: () => CONFIG.whatsapp ? window.open('https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent('Hola, quisiera consultar un repuesto. Origen: '+(activeCampaign||'WEB')), '_blank','noopener,noreferrer') : toast('Número oficial de WhatsApp pendiente de configurar.')}, 'Abrir')),
    el('div', {class:'card way'}, icon('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'), el('div', {}, el('b', {}, 'Llamada'), el('span', {class:'small muted'}, open ? '[Teléfono del mostrador] · lunes a sábado' : 'Agenda una llamada para mañana')), el('button', {class:'btn btn-sm', onclick: () => open ? toast('En producción marca al mostrador de Guayabal.') : advisorChat()}, open ? 'Llamar' : 'Agendar')));
}

// ---------- FAQ ----------
function renderFaq() {
  const q = $('#faq-q').value.trim().toLowerCase(), topics = ['Todas', ...new Set(FAQ.map((f) => f.t))];
  $('#faq-nav').replaceChildren(...topics.map((t) => el('button', {type:'button', 'aria-pressed': String(state.faqTopic === t), onclick: () => { state.faqTopic = t; renderFaq(); }}, t)));
  const list = FAQ.filter((f) => (state.faqTopic === 'Todas' || f.t === state.faqTopic) && (!q || (f.q + ' ' + f.a.join(' ')).toLowerCase().includes(q)));
  $('#faq-list').replaceChildren(...(list.length ? list.map((f, i) => el('details', {class:'q', open: i === 0 && !q ? true : null}, el('summary', {}, f.q), el('div', {class:'ans'}, el('span', {class:'who'}, f.t), ...f.a.map((a) => el('p', {}, a)))))
    : [el('div', {class:'empty'}, el('p', {style:'margin-bottom:10px'}, 'No encontramos preguntas con esa palabra.'), el('a', {class:'btn btn-primary', href:'#particulares'}, 'Preguntarle a un asesor'))]));
}

// ---------- ASESOR ----------
const waited = (it) => (it.respondedAt ?? nowMin) - Math.max(it.arrived, it.night || it.arrived < 8 * 60 ? 8 * 60 : it.arrived);
const whoOf = (it) => it.client ? CLIENTS[it.client].name : it.who || 'Cliente sin identificar';
function slaChip(it) {
  if (it.status === 'Pedido') return el('span', {class:'chip chip-ok'}, 'Pagado · alistar');
  if (it.status !== 'Nueva') { const w = waited(it); return el('span', {class:`chip ${w <= SLA ? 'chip-ok' : 'chip-bad'}`}, `Respondida en ${w} min`); }
  if (it.arrived > nowMin) return null;
  if (!isOpen() && (it.night || it.arrived >= 18 * 60 || it.arrived < 8 * 60 || it.autoAck)) return el('span', {class:'chip chip-steel'}, 'Acuse automático enviado');
  const w = waited(it), tone = w < SLA / 2 ? 'ok' : w <= SLA ? 'warn' : 'bad';
  return el('span', {class:`chip chip-${tone}`}, w <= SLA ? `${SLA - w} min para la meta` : `Vencida hace ${w - SLA} min`);
}
const visible = () => state.items.filter((it) => it.arrived <= nowMin || it.night);
function renderFilters() {
  const chans = ['Todos', 'Pedidos web', 'Chat web', 'WhatsApp', 'Instagram', 'Facebook', 'Teléfono', 'Correo', 'Mostrador', 'Seguimiento'];
  $('#filters').replaceChildren(...chans.map((c) => el('button', {type:'button', 'aria-pressed': String(state.filter === c), onclick: () => { state.filter = c; renderFilters(); renderInbox(); }}, c)));
}
function renderInbox() {
  const order = (it) => it.status === 'Pedido' ? 0 : it.status === 'Nueva' ? 1 : it.status === 'Cotizada' ? 2 : 3;
  const list = visible().filter((it) => state.filter === 'Todos' || (state.filter === 'Seguimiento' ? it.status === 'Cotizada' : state.filter === 'Pedidos web' ? it.status === 'Pedido' : it.ch === state.filter))
    .sort((a, b) => order(a) - order(b) || a.arrived - b.arrived);
  $('#inbox').replaceChildren(...(list.length ? list : [null]).map((it) => it ? el('li', {}, el('button', {'aria-current': String(state.sel === it.id), onclick: () => { state.sel = it.id; renderInbox(); renderDetail(); }},
    el('div', {class:'row1'}, el('span', {class:'who'}, whoOf(it)), el('span', {class:'muted', style:'font-size:12px'}, (it.arrived < 0 ? 'Anoche ' : '') + hhmm(it.arrived))),
    el('div', {class:'snip'}, it.msgs.at(-1).t),
    el('div', {class:'row3'}, el('span', {class:'chip'}, it.ch), it.status === 'Pedido' ? null : el('span', {class:'chip ' + (it.status === 'Nueva' ? '' : it.status === 'Cotizada' ? 'chip-steel' : it.result === 'Ganada' ? 'chip-ok' : 'chip-bad')}, it.status === 'Cerrada' ? it.result : it.status), slaChip(it))))
    : el('li', {class:'empty'}, 'No hay solicitudes en este filtro.')));
}
function renderDetail() {
  const it = state.items.find((x) => x.id === state.sel), box = $('#detail');
  if (!it) { box.replaceChildren(el('div', {class:'card empty'}, 'Elige una solicitud de la bandeja.')); return; }
  const c = it.client ? CLIENTS[it.client] : null, p = bySku(it.sku);
  const head = el('div', {class:'card pad'},
    el('div', {class:'detail-head'},
      el('div', {}, el('h2', {}, whoOf(it)), el('div', {class:'muted'}, `${it.motive} · ${it.ch} · llegó ${it.arrived < 0 ? 'anoche a las ' : 'a las '}${hhmm(it.arrived)}`)),
      el('div', {class:'actions'}, slaChip(it), el('span', {class:'chip chip-steel'}, it.cmp ? `Origen: ${it.cmp === 'WEB' ? it.origin : it.cmp + ' · ' + CAMPAIGNS[it.cmp]}` : `Origen: ${it.origin}`))),
    el('div', {class:'ficha'},
      el('div', {}, el('b', {}, 'Segmento'), c ? c.seg : (it.who ? 'Cuenta web' : 'Por identificar')),
      el('div', {}, el('b', {}, 'Vehículo o especialidad'), it.veh || (c ? c.veh : '—')),
      el('div', {}, el('b', {}, 'Zona'), c ? c.city : '—'),
      el('div', {}, el('b', {}, 'Pago'), c ? c.pay : 'Contado'),
      el('div', {}, el('b', {}, 'Datos personales'), (c && c.auth) || it.who ? 'Autorización registrada' : 'Sin autorización')));
  const alerts = [];
  if (it.status === 'Pedido') alerts.push(el('div', {class:'alert alert-ok'}, 'Pedido pagado en línea. No requiere cotización: pasa directo a bodega para alistar.'));
  else {
    if (!(c && c.auth) && !it.who) alerts.push(el('div', {class:'alert alert-warn'}, 'Pide la autorización de tratamiento de datos (Ley 1581 de 2012) en tu primera respuesta.'));
    if (it.autoAck) alerts.push(el('div', {class:'alert alert-steel'}, 'El asistente ya envió el acuse fuera de horario y prometió respuesta desde las 8:00 a. m.'));
    if (p && avail(p.sku) <= p.min) alerts.push(el('div', {class:'alert alert-bad'}, `${p.sku} está en el mínimo o por debajo (${avail(p.sku)} disponibles, mínimo ${p.min}). Confirma con bodega antes de prometer; reposición en ${p.repo} días.`));
    if (p && p.fits === 'confirmar') alerts.push(el('div', {class:'alert alert-warn'}, 'Batería: confirma polaridad y borne con el cliente antes de enviar precio (evita casos como PQR-02).'));
  }
  const thread = el('div', {class:'card pad thread'}, el('h3', {style:'font-size:18px'}, 'Conversación'), ...it.msgs.map((m) => el('div', {class:'msg ' + (m.from === 'cliente' ? 'bot' : 'me')}, m.t)));
  box.replaceChildren(head, ...alerts, thread, it.status === 'Pedido' ? orderCard(it) : it.status === 'Nueva' ? quoteForm(it) : it.status === 'Cotizada' ? resultForm(it) : closedCard(it));
}
function orderCard(it) {
  const o = state.orders.find((x) => x.id === it.order);
  if (!o) return el('div');
  return el('div', {class:'card pad', style:'display:grid;gap:10px'}, el('h3', {style:'font-size:18px'}, `Pedido ${o.id} · ${cop(o.total)}`),
    ...o.lines.map((l) => el('div', {class:'kv small'}, el('span', {}, `${l.qty} x ${bySku(l.sku).name} (${l.sku})`), el('b', {}, unitsBy(l.sku, 'Vendido', o.id).length + unitsBy(l.sku, 'En reparto', o.id).length + unitsBy(l.sku, 'Recibido', o.id).length >= l.qty ? 'Unidades asignadas' : 'Asignación parcial'))),
    el('div', {class:'small muted'}, `Pago: ${o.pay} · Entrega: ${o.route}`), tracker(o),
    o.status < 3 ? el('button', {class:'btn btn-steel', onclick: () => advanceOrder(o)}, `Marcar: ${STAGES[o.status + 1]}`) : el('div', {class:'alert alert-ok'}, 'Entregado. Encuesta de satisfacción enviada.'));
}
function quoteForm(it) {
  const c = it.client ? CLIENTS[it.client] : null;
  const skuSel = el('select', {id:'q-sku'}, ...PRODUCTS.map((p) => el('option', {value:p.sku, selected: p.sku === it.sku}, `${p.sku} · ${p.name}`)));
  const qty = el('input', {id:'q-qty', type:'number', min:'1', value:String(it.qty || 1)});
  const disc = el('input', {id:'q-disc', type:'number', min:'0', max:'30', value: c && c.seg === 'Taller' && (it.qty || 1) >= VOL_QTY ? '5' : '0'});
  const flete = el('input', {id:'q-flete', type:'number', min:'0', step:'1000', value: c && c.seg === 'Taller' ? '0' : String(SHIP_PART)});
  const prev = el('div', {class:'preview', id:'q-prev'}), warn = el('div');
  const build = () => {
    const p = bySku(skuSel.value), q = Math.max(1, Number(qty.value) || 1), d = Math.max(0, Number(disc.value) || 0), f = Math.max(0, Number(flete.value) || 0);
    const sub = p.price * q * (1 - d / 100), total = sub + f, [st] = stockState(p), noStock = q > avail(p.sku);
    warn.replaceChildren(...[d > 5 ? el('div', {class:'alert alert-warn'}, `Descuento de ${d} %: requiere aprobación de coordinación.`) : null, noStock ? el('div', {class:'alert alert-bad'}, `Solo hay ${avail(p.sku)} unidades disponibles. Ofrece entrega parcial o pedido al proveedor (${p.repo} días).`) : null].filter(Boolean));
    prev.textContent = `Hola${c ? ' ' + (c.seg === 'Taller' ? c.name : c.name.split(' ')[0]) : ''}, te comparto la cotización de Carsystem:\n\n${q} x ${p.name} (${p.sku}, ${p.brand})\nCompatible: ${p.compat}\nPrecio unitario: ${cop(p.price)}${d ? `  ·  descuento ${d} %` : ''}\nSubtotal: ${cop(sub)}\nDomicilio: ${f ? cop(f) : 'sin costo'}\nTotal: ${cop(total)} (IVA incluido)\n\nDisponibilidad: ${noStock ? 'parcial, te confirmo' : st.replace(/ \(\d+\)/, '')}\nEntrega: ${route()}\nGarantía: ${p.warranty} meses · Validez: 3 días\n\nPaga en línea con este enlace: carsystem.co/pagar/[código] (simulado)`;
  };
  [skuSel, qty, disc, flete].forEach((n) => n.addEventListener('input', build));
  build();
  return el('div', {class:'card pad', style:'display:grid;gap:14px'},
    el('h3', {style:'font-size:18px'}, 'Cotización estándar'),
    el('div', {class:'sugg'}, 'Sugerencia del asistente:', it.sku ? el('span', {class:'chip chip-steel'}, `${it.sku} según el vehículo y el mensaje`) : el('span', {class:'muted'}, 'sin referencia clara, revisa el vehículo')),
    el('div', {class:'quote-grid'},
      el('label', {class:'f', for:'q-sku'}, 'Referencia', skuSel), el('label', {class:'f', for:'q-qty'}, 'Cantidad', qty),
      el('label', {class:'f', for:'q-disc'}, 'Descuento (%)', disc), el('label', {class:'f', for:'q-flete'}, 'Domicilio (COP)', flete)),
    warn,
    el('div', {}, el('div', {class:'muted small', style:'margin-bottom:6px'}, 'Vista previa del mensaje, con enlace de pago en línea:'), prev),
    el('div', {class:'actions'},
      el('button', {class:'btn btn-primary', onclick: () => sendQuote(it, prev.textContent, skuSel.value, Number(qty.value) || 1)}, `Enviar por ${['Mostrador', 'Teléfono', 'Web', 'Chat web'].includes(it.ch) ? 'WhatsApp' : it.ch}`),
      el('span', {class:'muted small'}, 'Queda registrada con cliente, vehículo, SKU, canal y origen.')));
}
function sendQuote(it, text, sku, qty) {
  if (!isOpen()) { toast('Fuera de horario: la cotización se programa para las 8:00 a. m. Cambia la hora simulada para enviarla ahora.'); return; }
  it.msgs.push({from:'asesor', t:text}); it.status = 'Cotizada'; it.respondedAt = nowMin; it.quote = {sku, qty, value: bySku(sku).price * qty};
  moveUnits(sku, qty, 'En proceso de venta', it.id, 'Cotización enviada');
  toast(`Cotización enviada en ${waited(it)} min. Recordatorio de seguimiento programado a 24 h.`);
  renderInbox(); renderDetail(); renderKpis();
}
function resultForm(it) {
  const motivo = el('select', {id:'r-mot'}, el('option', {value:''}, 'Elige el motivo'), ...LOSS.map((m) => el('option', {}, m)));
  return el('div', {class:'card pad', style:'display:grid;gap:12px'},
    el('h3', {style:'font-size:18px'}, 'Seguimiento y resultado'),
    el('div', {class:'alert alert-steel'}, 'Si el cliente no responde, el sistema te recuerda a las 24 y 48 h. El motivo lo registra quien atendió.'),
    el('div', {class:'actions'},
      el('button', {class:'btn btn-steel', onclick: () => { it.status = 'Cerrada'; it.result = 'Ganada'; if (!it.quote) it.quote = {value:0}; if (it.quote.sku) moveUnits(it.quote.sku, it.quote.qty, 'Vendido', it.id, 'Venta confirmada', {from:'En proceso de venta'}); toast('Venta registrada una sola vez. Pasa a bodega para alistar en la ' + route() + '.'); renderInbox(); renderDetail(); renderKpis(); }}, 'Marcar ganada'),
      el('label', {class:'f', for:'r-mot', style:'min-width:200px'}, 'Motivo si se perdió', motivo),
      el('button', {class:'btn', onclick: () => { if (!motivo.value) { toast('Elige el motivo de pérdida: es obligatorio.'); motivo.focus(); return; } it.status = 'Cerrada'; it.result = 'Perdida'; it.loss = motivo.value; if (it.quote && it.quote.sku) moveUnits(it.quote.sku, it.quote.qty, 'Disponible', null, 'Cotización perdida: se libera', {from:'En proceso de venta', ref: it.id}); renderInbox(); renderDetail(); renderKpis(); }}, 'Marcar perdida')));
}
function closedCard(it) { return el('div', {class:`alert ${it.result === 'Ganada' ? 'alert-ok' : 'alert-bad'}`}, it.result === 'Ganada' ? `Ganada${it.quote && it.quote.value ? ' por ' + cop(it.quote.value) : ''}. Siguiente paso: alistamiento y aviso de entrega al cliente.` : `Perdida · motivo: ${it.loss}. Queda en el tablero para la revisión semanal.`); }

// ---------- INVENTARIO POR UNIDAD ----------
const ST = ['Disponible', 'En proceso de venta', 'Vendido', 'En reparto', 'Recibido'];
const ST_COLOR = {'Disponible':'var(--ok)', 'En proceso de venta':'var(--warn)', 'Vendido':'var(--steel)', 'En reparto':'#7a5bc4', 'Recibido':'var(--ink-2)'};
const ST_NOTE = {'Disponible':'En bodega, listo para vender', 'En proceso de venta':'Reservado por una cotización', 'Vendido':'Venta concretada, por entregar', 'En reparto':'Entregado al transportador', 'Recibido':'Con soporte de entrega'};
const FROM = {'En proceso de venta':['Disponible'], 'Vendido':['En proceso de venta', 'Disponible'], 'En reparto':['Vendido'], 'Recibido':['En reparto'], 'Disponible':['En proceso de venta']};
state.units = []; const serial = {};
const stamp = () => `9 nov · ${hhmm(nowMin)}`;
function newUnit(sku, by) { serial[sku] = (serial[sku] || 0) + 1; const u = {code:`${sku}-${String(serial[sku]).padStart(4, '0')}`, sku, status:'Disponible', ref:null, hist:[{t: by === 'Conteo físico' ? '30 sep' : stamp(), s:'Disponible', by}]}; state.units.push(u); return u; }
const avail = (sku) => state.units.filter((u) => u.sku === sku && u.status === 'Disponible').length;
const unitsBy = (sku, status, ref) => state.units.filter((u) => u.sku === sku && u.status === status && (ref === undefined || u.ref === ref));
function setStatus(u, to, ref, by, extra = {}) { u.status = to; u.ref = to === 'Disponible' ? null : (ref ?? u.ref); Object.assign(u, extra); u.hist.push({t: stamp(), s: to, by: by + (u.ref ? ` · ${u.ref}` : '') + (extra.soporte ? ` · ${extra.soporte}` : '') + (extra.carrier ? ` · ${extra.carrier}` : '')}); }
function moveUnits(sku, qty, to, ref, by, opts = {}) {
  const froms = opts.from ? [opts.from] : FROM[to], matchRef = opts.ref ?? ref;
  const ok = (u) => u.sku === sku && froms.includes(u.status) && (u.status === 'Disponible' || (matchRef ? u.ref === matchRef : u.status !== 'En proceso de venta'));
  const pick = state.units.filter(ok).sort((a, b) => froms.indexOf(a.status) - froms.indexOf(b.status)).slice(0, qty);
  pick.forEach((u) => setStatus(u, to, ref, by, opts.extra || {}));
  return pick.length;
}
PRODUCTS.forEach((p) => { for (let i = 0; i < p.stock; i++) newUnit(p.sku, 'Conteo físico'); });
// Ejemplos para que se vean los cinco estados
moveUnits('FR-102', 2, 'En proceso de venta', 'S-103', 'Cotización enviada');
moveUnits('FI-602', 4, 'Vendido', 'V-M118', 'Venta en mostrador · Taller Demo C');
moveUnits('RE-501', 1, 'Vendido', 'V-M117', 'Venta · Taller Demo D'); moveUnits('RE-501', 1, 'En reparto', 'V-M117', 'Despacho', {extra:{carrier:'Ruta 10:00 a. m.'}});
moveUnits('MO-202', 2, 'Vendido', 'V-M115', 'Venta · Taller Demo A'); moveUnits('MO-202', 2, 'En reparto', 'V-M115', 'Despacho', {extra:{carrier:'Ruta 3:00 p. m.'}}); moveUnits('MO-202', 2, 'Recibido', 'V-M115', 'Entrega', {extra:{soporte:'Guía RT-0412 · firma de Contacto Demo A'}});

function advanceOrder(o) {
  o.status = Math.min(3, o.status + 1);
  if (o.status === 2) o.lines.forEach((l) => moveUnits(l.sku, l.qty, 'En reparto', o.id, 'Despacho', {extra:{carrier: o.route ? o.route.replace('ruta de las ', 'Ruta ') : 'Ruta'}}));
  if (o.status === 3) o.lines.forEach((l) => moveUnits(l.sku, l.qty, 'Recibido', o.id, 'Entrega', {extra:{soporte:`Firma digital del cliente · guía ${o.id}-G`}}));
  toast(`Pedido ${o.id}: ${STAGES[o.status]}. ${o.status >= 2 ? 'Inventario actualizado. ' : ''}Aviso al cliente por WhatsApp (simulado).`);
  renderAll();
}

const MODES = [
  ['recibir', 'Recibir mercancía', 'Lee el código del producto: crea la unidad en Disponible e imprime su etiqueta'],
  ['reservar', 'Reservar para una cotización', 'Disponible → En proceso de venta'],
  ['vender', 'Confirmar venta', 'En proceso de venta o Disponible → Vendido'],
  ['despachar', 'Entregar al transportador', 'Vendido → En reparto'],
  ['entregar', 'Registrar entrega al cliente', 'En reparto → Recibido, con soporte'],
  ['consultar', 'Solo consultar', 'Muestra el estado y el historial, sin cambiar nada'],
];
const MODE_TO = {reservar:'En proceso de venta', vender:'Vendido', despachar:'En reparto', entregar:'Recibido'};
const inv = {mode:'despachar', log:[], last:null, lastSource:null, label:null};
function renderInvModes() {
  $('#inv-modes').replaceChildren(...MODES.map(([id, label, sub]) => el('label', {for:'m-' + id}, el('input', {type:'radio', name:'inv-mode', id:'m-' + id, value:id, checked: inv.mode === id, onchange: () => { inv.mode = id; renderInvExtra(); $('#scan-in').focus(); }}), el('span', {}, el('b', {}, label), el('small', {}, sub)))));
  renderInvExtra();
}
function renderInvExtra() {
  const box = $('#inv-extra'), m = inv.mode;
  const refIn = (ph) => el('label', {class:'f', for:'inv-ref'}, 'Referencia (cotización o pedido)', el('input', {id:'inv-ref', class:'inp', autocomplete:'off', placeholder: ph}));
  if (m === 'reservar' || m === 'vender') box.replaceChildren(refIn(m === 'reservar' ? 'S-104' : 'V-M120'));
  else if (m === 'despachar') box.replaceChildren(el('label', {class:'f', for:'inv-carrier'}, 'Transportador', el('select', {id:'inv-carrier', class:'inp'}, el('option', {}, 'Ruta 10:00 a. m.'), el('option', {}, 'Ruta 3:00 p. m.'), el('option', {}, 'Mensajería externa'))));
  else if (m === 'entregar') box.replaceChildren(el('label', {class:'f', for:'inv-proof'}, 'Soporte de entrega (obligatorio)', el('input', {id:'inv-proof', class:'inp', autocomplete:'off', placeholder:'Guía, nombre de quien recibe o foto de la firma'})));
  else box.replaceChildren();
}
function logScan(ok, code, text) { inv.log.unshift({ok, code, text, t: hhmm(nowMin)}); inv.log = inv.log.slice(0, 12); }
function scan(raw, source) {
  const code = raw.trim().toUpperCase(); if (!code) return;
  inv.lastSource = source; const m = inv.mode;
  const unit = state.units.find((u) => u.code === code), prod = bySku(code);
  if (!unit && !prod) { logScan(false, code, 'Código no reconocido. Revisa la etiqueta o regístralo como producto nuevo.'); return renderInventory(); }
  if (m === 'consultar') { $('#trace-q').value = code; logScan(true, code, unit ? `Consulta: ${unit.status}` : `Consulta: ${avail(code)} disponibles`); return renderInventory(); }
  if (m === 'recibir') {
    if (!prod) { logScan(false, code, `${code} ya existe: para recibir, lee el código del producto (${unit.sku}), no el de una unidad.`); return renderInventory(); }
    const u = newUnit(prod.sku, 'Recepción de proveedor'); inv.label = u.code; $('#trace-q').value = u.code;
    logScan(true, u.code, `Recibida 1 unidad de ${prod.name}. Etiqueta lista para imprimir.`); return renderAll();
  }
  const to = MODE_TO[m], ref = ($('#inv-ref') && $('#inv-ref').value.trim().toUpperCase()) || null;
  const extra = m === 'despachar' ? {carrier: $('#inv-carrier').value} : m === 'entregar' ? {soporte: $('#inv-proof').value.trim()} : {};
  if (m === 'entregar' && !extra.soporte) { logScan(false, code, 'Falta el soporte de entrega: escribe la guía o quién recibe antes de leer.'); $('#inv-proof').focus(); return renderInventory(); }
  if (unit) {
    if (!FROM[to].includes(unit.status)) { logScan(false, code, `Esta unidad está en "${unit.status}"; no puede pasar a "${to}".`); return renderInventory(); }
    setStatus(unit, to, ref, MODES.find((x) => x[0] === m)[1], extra); $('#trace-q').value = unit.code;
    logScan(true, code, `${bySku(unit.sku).name}: ${to}${unit.ref ? ' · ' + unit.ref : ''}`);
  } else {
    const n = moveUnits(prod.sku, 1, to, ref, MODES.find((x) => x[0] === m)[1], {extra});
    if (!n) { logScan(false, code, `No hay unidades de ${prod.sku} en ${FROM[to].join(' o ')} para pasar a "${to}".`); return renderInventory(); }
    logScan(true, code, `1 unidad de ${prod.name}: ${to}${ref ? ' · ' + ref : ''}`);
  }
  if (m === 'entregar') $('#inv-proof').value = '';
  renderAll();
}
function barcode(code) {
  let x = 10, bars = '';
  const bar = (w) => { bars += `<rect x="${x}" y="4" width="${w}" height="48"/>`; x += w; };
  const gap = (w) => { x += w; };
  bar(2); gap(1); bar(1); gap(1);
  for (const ch of code) { const n = ch.charCodeAt(0) * 7 + 13; for (let k = 0; k < 3; k++) { bar(((n >> (k * 2)) & 3) % 3 + 1); gap(((n >> (k * 2 + 1)) & 1) + 1); } }
  bar(2); gap(1); bar(1); gap(1); bar(2);
  return `<svg viewBox="0 0 ${x + 10} 56" preserveAspectRatio="none" aria-hidden="true"><g fill="#111">${bars}</g></svg>`;
}
function stDot(s) { return el('span', {class:'st', style:`--st:${ST_COLOR[s]}`}, el('i', {}), s); }
function renderInventory() {
  if (!$('#inv-flow')) return;
  $('#inv-flow').replaceChildren(...ST.map((s) => el('div', {class:'card', style:`--st:${ST_COLOR[s]}`}, el('b', {}, String(state.units.filter((u) => u.status === s).length)), el('span', {}, s), el('small', {}, ST_NOTE[s]))));
  const r = $('#reader');
  r.replaceChildren(el('span', {class:'online'}, el('i', {}), 'Lector en modo teclado listo'), inv.lastSource ? el('span', {class:'chip ' + (inv.lastSource === 'lector' ? 'chip-ok' : 'chip-steel')}, inv.lastSource === 'lector' ? 'Última lectura: lector de códigos' : inv.lastSource === 'simulado' ? 'Última lectura: simulada' : 'Última lectura: digitada') : null);
  // muestras
  const first = (sku, s) => state.units.find((u) => u.sku === sku && u.status === s);
  const samples = [['Producto', 'FR-101'], ['Disponible', (first('SU-301', 'Disponible') || {}).code], ['Vendido', (first('FI-602', 'Vendido') || {}).code], ['En reparto', (first('RE-501', 'En reparto') || {}).code], ['Desconocido', 'ZX-999']].filter((x) => x[1]);
  $('#inv-samples').replaceChildren(...samples.map(([k, c]) => el('button', {class:'btn btn-sm', type:'button', title:k, onclick: () => scan(c, 'simulado')}, c)));
  $('#inv-log').replaceChildren(...(inv.log.length ? inv.log.map((l) => el('li', {class: l.ok ? 'ok' : 'err'}, el('span', {class:'mono'}, `${l.t} · ${l.code}`), el('span', {}, l.text))) : [el('li', {class:'muted'}, 'Aún no hay lecturas en esta sesión.')]));
  // tabla
  $('#inv-table').replaceChildren(
    el('thead', {}, el('tr', {}, el('th', {}, 'Referencia'), ...ST.map((s) => el('th', {class:'n'}, s === 'En proceso de venta' ? 'En proceso' : s)), el('th', {class:'n'}, 'Mínimo'), el('th', {}, ''))),
    el('tbody', {}, ...PRODUCTS.map((p) => {
      const c = ST.map((s) => state.units.filter((u) => u.sku === p.sku && u.status === s).length), low = c[0] < p.min;
      return el('tr', {}, el('td', {}, el('div', {class:'prodcell'}, photo(p.sku, true), el('div', {}, el('b', {style:'font-size:14px'}, p.name), el('div', {class:'mono muted'}, p.sku)))),
        ...c.map((n, i) => el('td', {class:'n' + (n ? '' : ' zero'), style: i === 0 ? 'font-weight:700' : ''}, String(n))),
        el('td', {class:'n'}, String(p.min)),
        el('td', {}, low ? el('span', {class:'chip chip-bad'}, `Reponer · ${p.repo} días`) : el('span', {class:'chip chip-ok'}, 'OK')));
    })));
  renderTrace();
}
function renderTrace() {
  const q = $('#trace-q').value.trim().toUpperCase(), box = $('#trace');
  if (!q) { box.replaceChildren(el('p', {class:'small muted'}, 'Escribe o lee un código para ver dónde está la unidad y por qué estados pasó.')); return; }
  const unit = state.units.find((u) => u.code === q);
  if (unit) {
    const lbl = el('div', {class:'label'}); lbl.innerHTML = barcode(unit.code); lbl.append(el('span', {class:'mono'}, unit.code), el('span', {style:'font-size:12px'}, `${bySku(unit.sku).name} · Carsystem`));
    box.replaceChildren(el('div', {class:'two', style:'gap:16px'},
      el('div', {style:'display:grid;gap:8px;align-content:start'}, el('div', {class:'actions'}, el('b', {style:'font-size:17px'}, bySku(unit.sku).name), stDot(unit.status)),
        el('div', {class:'small muted'}, unit.ref ? `Asociada a ${unit.ref}` : 'Sin cotización ni pedido asociado'),
        el('ol', {style:'margin:0;padding-left:18px;display:grid;gap:4px;font-size:13px'}, ...unit.hist.map((h) => el('li', {}, el('b', {}, h.s), ` · ${h.t} · ${h.by}`)))),
      el('div', {style:'display:grid;gap:8px;align-content:start'}, lbl, el('button', {class:'btn btn-sm', type:'button', onclick: () => toast('En producción se envía a la impresora térmica de etiquetas.')}, 'Imprimir etiqueta'))));
    return;
  }
  const p = bySku(q) || PRODUCTS.find((x) => q.length > 2 && x.name.toUpperCase().includes(q));
  if (!p) { box.replaceChildren(el('p', {class:'small', style:'color:var(--bad)'}, 'No encontramos ese código.')); return; }
  const list = state.units.filter((u) => u.sku === p.sku);
  box.replaceChildren(el('div', {class:'tablewrap'}, el('table', {class:'t'}, el('thead', {}, el('tr', {}, el('th', {}, 'Unidad'), el('th', {}, 'Estado'), el('th', {}, 'Referencia'), el('th', {}, 'Último movimiento'))),
    el('tbody', {}, ...list.map((u) => el('tr', {}, el('td', {}, el('button', {class:'linkbtn mono', type:'button', onclick: () => { $('#trace-q').value = u.code; renderTrace(); }}, u.code)), el('td', {}, stDot(u.status)), el('td', {class:'small'}, u.ref || '—'), el('td', {class:'small muted'}, u.hist.at(-1).t)))))));
}
// Lector en modo teclado: los lectores USB/Bluetooth escriben el código muy rápido y terminan con Enter.
(() => {
  const input = $('#scan-in'); let times = [];
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); const gaps = times.slice(1).map((t, i) => t - times.at(i)); const fast = gaps.length >= 4 && gaps.reduce((a, b) => a + b, 0) / gaps.length < 35; scan(input.value, fast ? 'lector' : 'manual'); input.value = ''; times = []; return; }
    if (e.key.length === 1) times.push(performance.now());
  });
  let buf = '', lastT = 0;
  document.addEventListener('keydown', (e) => {
    if ($('#view-inventario').hidden) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(tag)) return;
    const now = performance.now(); if (now - lastT > 60) buf = ''; lastT = now;
    if (e.key === 'Enter') { if (buf.length >= 5) { scan(buf, 'lector'); e.preventDefault(); } buf = ''; return; }
    if (e.key.length === 1) buf += e.key;
  });
  $('#trace-q').addEventListener('input', renderTrace);
})();
renderInvModes();

// ---------- GERENCIA ----------
function kpiCard(lbl, val, base, goal, fmt) {
  const v = val === null ? '—' : fmt ? fmt(val) : pct(val);
  return el('div', {class:'card kpi'}, el('span', {class:'lbl'}, lbl), el('span', {class:'val'}, v),
    el('span', {class:'base'}, base === null ? goal : `Línea base ${pct(base)} · meta ${pct(goal)}`),
    base === null ? null : el('div', {class:'bar', 'aria-hidden':'true'}, el('i', {style:`width:${Math.min(100, val ?? 0)}%`}), el('s', {style:`left:${goal}%`})));
}
function renderKpis() {
  const resp = state.items.filter((i) => i.respondedAt !== null), fast = resp.filter((i) => waited(i) <= SLA).length;
  const closed = state.items.filter((i) => i.status === 'Cerrada'), won = closed.filter((i) => i.result === 'Ganada').length;
  const vis = visible(), ident = vis.filter((i) => i.client || i.who).length, withOrigin = vis.filter((i) => i.cmp).length;
  const web = state.orders.filter((o) => o.channel === 'Web');
  $('#kpis').replaceChildren(
    kpiCard('Respondidas en 60 min o menos', resp.length ? fast / resp.length * 100 : null, BASE.fast, 50),
    kpiCard('Conversión de las cerradas', closed.length ? won / closed.length * 100 : null, BASE.conv, 52),
    kpiCard('Solicitudes con origen registrado', vis.length ? withOrigin / vis.length * 100 : null, BASE.attr, 50),
    kpiCard('Solicitudes con cliente identificado', vis.length ? ident / vis.length * 100 : null, BASE.ident, 90),
    kpiCard('Ventas digitales hoy', web.length, null, `${web.length} pedido${web.length === 1 ? '' : 's'} · ${cop(web.reduce((s, o) => s + o.total, 0))}`, (v) => String(v)));
  const est = ['Pedido', 'Nueva', 'Cotizada', 'Cerrada'];
  $('#t-estado').replaceChildren(el('tr', {}, el('th', {}, 'Estado'), el('th', {class:'n'}, 'Solicitudes')), ...est.map((s) => el('tr', {}, el('td', {}, s === 'Pedido' ? 'Pedido web pagado' : s), el('td', {class:'n'}, String(vis.filter((i) => i.status === s).length)))),
    ...LOSS.filter((m) => closed.some((i) => i.loss === m)).map((m) => el('tr', {}, el('td', {}, `Perdida · ${m}`), el('td', {class:'n'}, String(closed.filter((i) => i.loss === m).length)))));
  const origins = {}; vis.forEach((i) => { const k = i.cmp ? (i.cmp === 'WEB' ? `Web · ${i.origin}` : `${i.cmp} · ${CAMPAIGNS[i.cmp]}`) : 'Sin código de origen'; origins[k] = (origins[k] || 0) + 1; });
  $('#t-origen').replaceChildren(el('tr', {}, el('th', {}, 'Origen'), el('th', {class:'n'}, 'Solicitudes')), ...Object.entries(origins).sort((a, b) => b[1] - a[1]).map(([k, n]) => el('tr', {}, el('td', {}, k), el('td', {class:'n'}, String(n)))));
}

// ---------- Navegación, reloj y arranque ----------
const VIEWS = ['inicio', 'talleres', 'particulares', 'faq', 'bandeja', 'inventario', 'gerencia'];
function routeView() {
  const h = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'inicio';
  const internal = ['bandeja','inventario','gerencia'].includes(h);
  document.body.dataset.area = internal ? 'admin' : 'public';
  $('#admin-banner').hidden = !internal;
  if (internal) {
    const titles = {gerencia:['Resumen gerencial','Indicadores comerciales y rendimiento del piloto.'],bandeja:['Cotizaciones','Gestione las solicitudes y los tiempos de respuesta.'],inventario:['Inventario','Controle las existencias y la trazabilidad de cada unidad.']};
    $('#admin-page-title').textContent = titles[h][0];
    $('#admin-page-description').textContent = titles[h][1];
  }
  VIEWS.forEach((v) => { $('#view-' + v).hidden = v !== h; const t = $('#tab-' + v); if (t) { if (v === h) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current'); } });
  window.scrollTo(0, 0);
}
$('#sim-time').addEventListener('change', (e) => { const [h, m] = e.target.value.split(':').map(Number); nowMin = h * 60 + m; renderAll(); chatStart(); });
$('#btn-cart').addEventListener('click', openDrawer);
$('#drawer-x').addEventListener('click', closeDrawer);
$('#modal-x').addEventListener('click', () => { state.pending = null; closeModal(); });
$('#scrim').addEventListener('click', () => { closeDrawer(); closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeDrawer(); closeModal(); } });
$('#btn-user').addEventListener('click', () => state.user ? signOut() : loginModal());
$('#faq-q').addEventListener('input', renderFaq);
function renderAll() {
  $('#home-open').textContent = isOpen() ? 'Abierto ahora · asesores en línea' : 'Cerrado ahora · deja tu caso y te respondemos desde las 8:00 a. m.';
  renderTaller(); renderProducts(); renderWays(); renderFaq(); renderFilters(); renderInbox(); renderDetail(); renderKpis(); renderCartAll(); renderInventory();
}
window.addEventListener('hashchange', routeView);
fillFinder(); renderQuickOrder(); routeView(); renderUser(); renderAll(); chatStart();

// Solicitudes de campaña y cotización (solo memoria local de la pestaña)
const campaignCodes = {'WA-TALLER-DIFUSION':'Difusión WhatsApp talleres','IG-PART-FRENOS':'Pauta Instagram frenos','GG-TODOS-PERFIL':'Perfil de Google'};
Object.assign(CAMPAIGNS,campaignCodes);
const rawCampaign = new URLSearchParams(location.search).get('campaign');
const activeCampaign = Object.hasOwn(campaignCodes,rawCampaign) ? rawCampaign : null;
function requestQuote(){
 const name=el('input',{placeholder:'Ej. Cliente demo',required:true,maxlength:80});
 const segment=el('select',{},el('option',{},'Particular'),el('option',{},'Taller'));
 const vehicle=el('input',{placeholder:'Marca, modelo y año',required:true,maxlength:100});
 const product=el('input',{placeholder:'Repuesto o referencia',required:true,maxlength:120});
 const qty=el('input',{type:'number',min:1,max:1000,value:1,required:true});
 const check=el('input',{type:'checkbox',required:true});
 const form=el('form',{class:'dialog-form',onsubmit:e=>{e.preventDefault(); const item={id:'S-'+(900+state.items.length),ch:'Chat web',client:null,who:name.value.trim(),origin:activeCampaign?campaignCodes[activeCampaign]:'Sitio web',cmp:activeCampaign||'WEB',motive:'Solicitud de cotización',arrived:nowMin,sku:PRODUCTS.find(p=>p.sku.toLowerCase()===product.value.trim().toLowerCase())?.sku||null,qty:Number(qty.value),veh:vehicle.value.trim(),msgs:[{from:'cliente',t:segment.value+' · '+product.value.trim()}],status:'Nueva',respondedAt:null,quote:null,result:null,loss:null,autoAck:!isOpen()}; state.items.unshift(item);renderInbox();renderKpis();closeModal();toast('Solicitud '+item.id+' registrada en la demo.');}},el('p',{class:'alert alert-steel'},'Use datos ficticios. Esta solicitud no se envía a un servidor.'),...(activeCampaign?[el('p',{class:'small muted'},'Campaña: '+activeCampaign)]:[]),el('label',{class:'f'},'Nombre de prueba',name),el('label',{class:'f'},'Tipo de cliente',segment),el('label',{class:'f'},'Vehículo',vehicle),el('label',{class:'f'},'Repuesto',product),el('label',{class:'f'},'Cantidad',qty),el('label',{class:'check'},check,'Entiendo que esta es una simulación sin datos reales.'),el('button',{class:'btn btn-primary',type:'submit'},'Registrar solicitud demo'));
 openModal('Pedir cotización', [form]);
}
$('#request-quote').addEventListener('click',requestQuote);
$('#btn-theme').addEventListener('click',()=>{const current=document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=current==='dark'?'light':'dark';});
if(activeCampaign){location.hash='#inicio';requestQuote();}

// Búsqueda directa desde la portada, sin alterar los filtros de otros módulos.
$('#home-search').addEventListener('submit', e => {
 e.preventDefault();
 $('#f-marca').value = ''; fillModels(); $('#f-anio').value = '';
 $('#f-cat').value = $('#home-category').value; renderProducts(); location.hash = '#particulares';
});
