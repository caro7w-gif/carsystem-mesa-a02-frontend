
// ===== Datos originales del prototipo V1.2 (sin cambios) =====
// Número oficial, con código de país, sin + ni espacios. No inventar.
const CONFIG = Object.freeze({ whatsapp: '' });

// ---------- Datos del expediente (PRD-01 + INV-01) ----------
const PRODUCTS = [
  {sku:'FR-101', name:'Pastillas de freno delanteras', cat:'Frenos', price:128000, brand:'Frenotec', spec:'Juego x4 · semimetálico · con sensor acústico', warranty:6, stock:12, min:15, repo:3,
   fits:[['Mazda','2',2015,2020],['Mazda','3',2014,2019],['Mazda','CX-30',2020,2022]], compat:'Mazda 3 (2014–2019); Mazda 2 (2015–2020); CX-30 (2020–2022)'},
  {sku:'FR-102', name:'Disco de freno ventilado', cat:'Frenos', price:198000, brand:'Frenotec', spec:'Unidad · 259 mm · ventilado', warranty:6, stock:9, min:6, repo:5,
   fits:[['Renault','Logan',2013,2020],['Renault','Sandero',2013,2020],['Renault','Duster',2012,2019]], compat:'Renault Logan y Sandero (2013–2020); Duster 4x2 (2012–2019)'},
  {sku:'MO-201', name:'Filtro de aceite', cat:'Filtros', price:42000, brand:'Filtrex', spec:'Rosca 3/4-16 · válvula antidrenaje', warranty:3, stock:18, min:20, repo:7,
   fits:[['Chevrolet','Spark',2008,2021],['Chevrolet','Sail',2011,2019],['Chevrolet','Aveo',2008,2017],['Renault','Logan',2010,2022],['Renault','Sandero',2010,2022],['Renault','Duster',2012,2022]], compat:'Chevrolet Spark, Sail y Aveo; Renault 1.4/1.6 (rosca 3/4-16 UNF)'},
  {sku:'MO-202', name:'Kit de distribución', cat:'Motor', price:420000, brand:'Motrix', spec:'Correa + tensor + polea guía', warranty:12, stock:8, min:4, repo:7,
   fits:[['Chevrolet','Sail',2011,2019],['Chevrolet','Aveo',2008,2017]], compat:'Chevrolet Sail 1.4 (2011–2019); Aveo 1.4/1.6 (2008–2017)'},
  {sku:'SU-301', name:'Amortiguador delantero', cat:'Suspensión', price:286000, brand:'Suspentec', spec:'Delantero · aplica ambos lados', warranty:6, stock:11, min:8, repo:5,
   fits:[['Renault','Sandero',2012,2019],['Renault','Logan',2012,2019]], compat:'Renault Sandero y Logan (2012–2019)'},
  {sku:'SU-302', name:'Rótula de dirección', cat:'Suspensión', price:98000, brand:'Suspentec', spec:'Unidad', warranty:6, stock:10, min:8, repo:5,
   fits:[['Chevrolet','Spark GT',2011,2021],['Chevrolet','Beat',2011,2021]], compat:'Chevrolet Spark GT y Beat (2011–2021)'},
  {sku:'EL-401', name:'Batería 12V 60Ah', cat:'Eléctrico', price:385000, brand:'Voltra', spec:'Polaridad y borne según vehículo', warranty:12, stock:7, min:8, repo:3,
   fits:'confirmar', compat:'Varios modelos · polaridad y borne según vehículo: confirmar con asesor'},
  {sku:'EL-402', name:'Alternador', cat:'Eléctrico', price:690000, brand:'Voltra', spec:'Conector de 3 pines', warranty:6, stock:5, min:2, repo:10,
   fits:[['Chevrolet','Sail',2013,2019]], compat:'Chevrolet Sail 1.4 (2013–2019) · conector de 3 pines'},
  {sku:'RE-501', name:'Radiador', cat:'Refrigeración', price:475000, brand:'Termik', spec:'Transmisión mecánica', warranty:6, stock:6, min:4, repo:7,
   fits:[['Chevrolet','Spark GT',2011,2020],['Chevrolet','Beat',2011,2020]], compat:'Chevrolet Spark GT y Beat (2011–2020) · transmisión mecánica'},
  {sku:'RE-502', name:'Termostato', cat:'Refrigeración', price:76000, brand:'Termik', spec:'Motor K4M 1.6 16V', warranty:6, stock:12, min:10, repo:7,
   fits:[['Renault','Logan',2010,2022],['Renault','Sandero',2010,2022],['Renault','Duster',2012,2022]], compat:'Renault motor K4M 1.6 16V'},
  {sku:'FI-601', name:'Filtro de aire', cat:'Filtros', price:59000, brand:'Filtrex', spec:'Panel plisado', warranty:3, stock:15, min:15, repo:7,
   fits:[['Renault','Logan',2010,2022],['Renault','Sandero',2010,2022],['Renault','Duster',2012,2022]], compat:'Renault Logan, Sandero y Duster 1.6'},
  {sku:'FI-602', name:'Filtro de combustible', cat:'Filtros', price:67000, brand:'Filtrex', spec:'Filtro en línea', warranty:3, stock:14, min:10, repo:7,
   fits:[['Chevrolet','Sail',2011,2019],['Chevrolet','Aveo',2008,2017]], compat:'Chevrolet Sail y Aveo · filtro en línea'},
];
const VEHICLES = {Chevrolet:['Aveo','Beat','Sail','Spark','Spark GT'], Kia:['Picanto'], Mazda:['2','3','CX-30'], Nissan:['March'], Renault:['Duster','Logan','Sandero'], Toyota:['Hilux']};
const CLIENTS = {
  C001:{name:'Taller Demo A', seg:'Taller', city:'Medellín · Belén', veh:'Mecánica general · Mazda, Chevrolet, Renault', pay:'Crédito 30 días', auth:true},
  C002:{name:'Taller Demo B', seg:'Taller', city:'Bello · Niquía', veh:'Frenos y suspensión', pay:'Contado', auth:false},
  C004:{name:'Taller Demo C', seg:'Taller', city:'Itagüí · Santa María', veh:'Mecánica general y sincronización', pay:'Crédito 15 días', auth:true},
  C005:{name:'Taller Demo D', seg:'Taller', city:'Envigado · Centro', veh:'Diagnóstico electrónico y motor', pay:'Crédito 30 días', auth:true},
  C006:{name:'Cliente Demo A', seg:'Particular', city:'Medellín · Laureles', veh:'Renault Sandero 2016', pay:'Contado', auth:false},
  C009:{name:'Cliente Demo B', seg:'Particular', city:'Medellín · Manrique', veh:'Renault Logan 2015', pay:'Contado', auth:false},
  C010:{name:'Cliente Demo C', seg:'Particular', city:'Itagüí · Ditaires', veh:'Mazda 2 2020', pay:'Contado', auth:true},
  C011:{name:'Taller Demo E', seg:'Taller', city:'Medellín · Guayabal', veh:'Servicio 24 horas · grúa y mecánica rápida', pay:'Contado', auth:true},
};
const DEMO_USERS = {
  'taller@example.invalid': {type:'taller', client:'C001', name:'Taller Demo A', contact:'Contacto Demo A', credit:true, limit:5000000, used:1680000},
  'cliente@example.invalid': {type:'particular', client:'C010', name:'Cliente Demo C', contact:'Contacto Demo C', vehicle:['Mazda','2',2020]},
};
const DEMO_CODE = '482193';
// Historial ilustrativo de ventas de Taller Demo A (VTA-01)
const SEED_ORDERS = [
  {id:'V035', client:'C001', date:'23 sep 2026', lines:[{sku:'MO-202', qty:4}], total:1680000, status:3, pay:'Crédito 30 días', channel:'Histórico'},
  {id:'V007', client:'C001', date:'17 ago 2026', lines:[{sku:'RE-501', qty:2}], total:950000, status:3, pay:'Crédito 30 días', channel:'Histórico'},
  {id:'V034', client:'C001', date:'24 jul 2026', lines:[{sku:'MO-201', qty:4}], total:168000, status:3, pay:'Crédito 30 días', channel:'Histórico'},
  {id:'V010', client:'C001', date:'15 jul 2026', lines:[{sku:'FI-601', qty:3}], total:177000, status:3, pay:'Crédito 30 días', channel:'Histórico'},
];
const CAMPAIGNS = {'CMP-01':'Vacaciones: revisa tus frenos','CMP-02':'Lluvias: baterías','CMP-03':'Descuentos por volumen para talleres','CMP-04':'Perfil de Google','CMP-05':'Contenido orgánico'};
const SEED = [
  {id:'S-101', ch:'WhatsApp', client:'C004', origin:'Difusión WhatsApp talleres', cmp:'CMP-03', motive:'Solicitud de cotización', arrived:8*60+52, sku:'FI-602', qty:4, msgs:['Buenos días, necesito 4 filtros de combustible para Sail. ¿Me los mandan en la ruta de las 10?']},
  {id:'S-102', ch:'Instagram', client:null, origin:'Pauta Instagram', cmp:'CMP-02', motive:'Consulta de compatibilidad', arrived:-(2*60+20), sku:'EL-401', qty:1, veh:'Kia Picanto 2019', msgs:['Hola, ¿qué batería le sirve a un Picanto 2019? ¿Precio?'], night:true},
  {id:'S-103', ch:'WhatsApp', client:'C006', origin:'Pauta Instagram', cmp:'CMP-01', motive:'Solicitud de cotización', arrived:-(2*60+1), sku:'FR-102', qty:2, msgs:['Buenas noches. Vi la publicación de frenos. ¿Discos para Sandero 2016? Los necesito mañana.'], night:true},
  {id:'S-104', ch:'Teléfono', client:'C001', origin:'Cliente recurrente', cmp:null, motive:'Consulta de disponibilidad', arrived:8*60+31, sku:'FR-101', qty:6, msgs:['Llamada: Contacto Demo A pregunta si hay 6 juegos de pastillas para Mazda 3. Tiene un carro en el elevador.']},
  {id:'S-105', ch:'Facebook', client:null, origin:'No registrado', cmp:null, motive:'Consulta de precio', arrived:9*60+5, sku:'MO-202', qty:1, veh:'Chevrolet Sail 2015', msgs:['¿Cuánto vale el kit de repartición para Sail 2015?']},
  {id:'S-106', ch:'WhatsApp', client:'C010', origin:'Perfil de Google', cmp:'CMP-04', motive:'Solicitud de cotización', arrived:7*60+58, sku:'FR-101', qty:1, msgs:['Hola, me suenan los frenos del Mazda 2. ¿Tienen pastillas delanteras?']},
  {id:'S-107', ch:'Correo', client:'C005', origin:'Cliente recurrente', cmp:null, motive:'Solicitud de cotización', arrived:8*60+10, sku:'RE-501', qty:1, msgs:['Cotización: 1 radiador Spark GT mecánico. Factura a nombre de Taller Demo D.']},
  {id:'S-108', ch:'Mostrador', client:'C011', origin:'Cliente recurrente', cmp:null, motive:'Solicitud de cotización', arrived:9*60+10, sku:'SU-301', qty:2, msgs:['Mostrador: piden 2 amortiguadores delanteros Logan 2014, pagan de contado.']},
];
const LOSS = ['Precio','Compró a competidor','Respuesta tardía','Sin seguimiento','Sin disponibilidad','Otro'];
const SLA = 60, VOL_QTY = 4, VOL_DISC = 0.05, SHIP_PART = 8000;
const BASE = {conv:45.8, fast:18.8, attr:22.6, ident:74.0};
const ADVISORS = ['Asesor Demo A', 'Asesor Demo B'];
const FAQ = [
  {
    "t": "Cotizaciones",
    "q": "¿Cómo pido una cotización?",
    "a": [
      "Desde el botón Pedir cotización, con el repuesto y la marca, modelo y año."
    ]
  },
  {
    "t": "Cotizaciones",
    "q": "¿Cuánto tardan en responder?",
    "a": [
      "Meta del piloto: máximo 60 minutos en horario de atención."
    ]
  },
  {
    "t": "Cotizaciones",
    "q": "¿Qué pasa si escribo fuera de horario?",
    "a": [
      "La solicitud se registra para el siguiente día hábil en la demo."
    ]
  },
  {
    "t": "Compatibilidad",
    "q": "¿Cómo sé si el repuesto le sirve a mi carro?",
    "a": [
      "Se verifican marca, modelo y año antes de cotizar."
    ]
  },
  {
    "t": "Cotizaciones",
    "q": "¿El producto cotizado queda reservado?",
    "a": [
      "En la demo pasa a En proceso de venta. Vigencia pendiente de confirmación."
    ]
  },
  {
    "t": "Pagos",
    "q": "¿Qué medios de pago reciben?",
    "a": [
      "Por confirmar. Los pagos de esta versión son simulados."
    ]
  },
  {
    "t": "Entregas",
    "q": "¿Hacen domicilios?",
    "a": [
      "Cobertura y valor sujetos a confirmación."
    ]
  },
  {
    "t": "Entregas",
    "q": "¿Cuándo llega mi pedido?",
    "a": [
      "Depende de la ruta. Horarios y cobertura por validar."
    ]
  },
  {
    "t": "Garantías y devoluciones",
    "q": "¿Tienen garantía?",
    "a": [
      "Condiciones y plazo pendientes de validación."
    ]
  },
  {
    "t": "Garantías y devoluciones",
    "q": "¿Puedo cambiar o devolver un producto?",
    "a": [
      "Condiciones de cambio y devolución por definir."
    ]
  },
  {
    "t": "Cotizaciones",
    "q": "¿Cuánto cuesta el repuesto?",
    "a": [
      "Depende de la referencia y del vehículo. Precio y disponibilidad se confirman al cotizar."
    ]
  },
  {
    "t": "Entregas",
    "q": "¿Cómo sé en qué estado va mi pedido?",
    "a": [
      "La demo muestra confirmación, reparto y entrega."
    ]
  },
  {
    "t": "Crédito",
    "q": "¿Hay precio por volumen para talleres?",
    "a": [
      "Escalas y condiciones por confirmar; la demo incluye una propuesta."
    ]
  },
  {
    "t": "Crédito",
    "q": "¿Puedo comprar a crédito?",
    "a": [
      "Para talleres aprobados, sujeto a cupo y condiciones por validar."
    ]
  },
  {
    "t": "Pagos",
    "q": "¿Puedo pagar en línea o volver a pedir lo mismo?",
    "a": [
      "El pago y la repetición de pedidos se pueden simular; los medios reales están pendientes."
    ]
  }
];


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

// ===== Núcleo común Carsystem (estado, reglas, inventario por unidad) =====
// Mantiene las reglas del prototipo V1.2. Solo cambia la presentación.
// replaceChildren nativo escribe "null" si recibe null: se filtran los vacíos (error visible en V1.2).
const _rc = Element.prototype.replaceChildren; Element.prototype.replaceChildren = function (...k) { return _rc.apply(this, k.flat().filter((x) => x !== null && x !== undefined && x !== false)); };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs || {})) { if (k === 'class') n.className = v; else if (k === 'html') n.innerHTML = v; else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v); else if (v !== null && v !== undefined && v !== false) n.setAttribute(k, v === true ? '' : v); } for (const c of kids.flat()) { if (c === null || c === undefined || c === false) continue; n.append(c.nodeType ? c : document.createTextNode(String(c))); } return n; };
const cop = (v) => '$' + Math.round(v).toLocaleString('es-CO');
const pct = (v) => (Math.round(v * 10) / 10).toLocaleString('es-CO', {minimumFractionDigits: 1}) + ' %';
const bySku = (s) => PRODUCTS.find((p) => p.sku === s);
const ICON = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', cart:'<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', chat:'<path d="M21 12a8 8 0 0 1-11.7 7.1L4 20l1-4.9A8 8 0 1 1 21 12z"/>',
  wa:'<path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6L3 21z"/><path d="M9 10c.5 2 2 3.5 4 4l1.2-1.2 2 .8-.5 2c-3.6 0-7.5-3.9-7.5-7.5l2-.5.8 2L9 10z"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>', box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  inbox:'<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5 5h14l2 8v6H3v-6z"/>', doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', barcode:'<path d="M4 5v14M7 5v14M10 5v14M14 5v14M16 5v14M20 5v14"/>', follow:'<path d="M4 12h12M12 6l6 6-6 6"/><path d="M20 4v16"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', megaphone:'<path d="M3 10v4h3l7 4V6L6 10z"/><path d="M17 9a4 4 0 0 1 0 6"/>', check:'<path d="m5 12 5 5 9-11"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>', star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  filter:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>', bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', reserve:'<path d="M6 3h12v18l-6-4-6 4z"/>', car:'<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13" r="1"/><circle cx="16.5" cy="13" r="1"/>',
};
const icon = (name, size = 18) => { const s = el('span', {class:'ico', 'aria-hidden':'true'}); s.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[name] || ''}</svg>`; return s; };

// ---------- Tiempo simulado y reglas de atención ----------
const SIM_TIMES = [['9:15', 'Lun 9 nov · 9:15 a. m.'], ['13:50', 'Lun 9 nov · 1:50 p. m.'], ['21:40', 'Lun 9 nov · 9:40 p. m. (cerrado)']];
let nowMin = 9 * 60 + 15;
const isOpen = () => nowMin >= 8 * 60 && nowMin < 18 * 60;
const hhmm = (m) => { const d = ((m % 1440) + 1440) % 1440, h = Math.floor(d / 60), mm = String(d % 60).padStart(2, '0'); return `${((h + 11) % 12) + 1}:${mm} ${h < 12 ? 'a. m.' : 'p. m.'}`; };
const route = () => nowMin < 9 * 60 + 15 ? 'ruta de las 10:00 a. m. de hoy' : nowMin < 14 * 60 ? 'ruta de las 3:00 p. m. de hoy' : 'ruta de las 10:00 a. m. de mañana';
const stockState = (p) => { const n = avail(p.sku); return n === 0 ? ['Agotado', 'bad'] : n <= p.min ? [`Pocas unidades (${n})`, 'warn'] : [`Disponible (${n})`, 'ok']; };
const fitsVehicle = (p, marca, modelo, anio) => { if (p.fits === 'confirmar') return 'confirmar'; return p.fits.some(([b, m, a, z]) => b === marca && m === modelo && (!anio || (anio >= a && anio <= z))); };
let toastT; const toast = (t, tone) => { const n = $('#toast'); if (!n) return; n.textContent = t; n.dataset.tone = tone || ''; n.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { n.hidden = true; }, 3600); };
const chip = (text, tone = '', extra = '') => el('span', {class:`chip ${tone ? 'chip-' + tone : ''} ${extra}`.trim()}, text);

// ---------- Fotografía ilustrativa (SVG propio; cada propuesta define su estudio por CSS) ----------
function photo(sku, small) {
  const p = bySku(sku); const box = el('div', {class:'ph' + (small ? ' ph-sm' : ''), role:'img', 'aria-label': `Imagen ilustrativa de ${p ? p.name : sku}`});
  box.innerHTML = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect class="bg" width="200" height="140"/><ellipse class="sh" cx="100" cy="126" rx="62" ry="7"/>${ART[sku] ? ART[sku]() : ''}</svg>`;
  if (!small) box.append(el('span', {class:'tag'}, 'Imagen ilustrativa'));
  return box;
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

// ---------- Estado ----------
Object.assign(CAMPAIGNS, {'WA-TALLER-DIFUSION':'Difusión WhatsApp talleres','IG-PART-FRENOS':'Pauta Instagram frenos','GG-TODOS-PERFIL':'Perfil de Google'});
const ST = ['Disponible', 'En proceso de venta', 'Vendido', 'En reparto', 'Recibido'];
// Colores de estado dentro de la paleta corporativa (el V1.2 usaba un morado externo para "En reparto").
const ST_TONE = {'Disponible':'ok', 'En proceso de venta':'warn', 'Vendido':'navy', 'En reparto':'steel', 'Recibido':'mute'};
const ST_NOTE = {'Disponible':'En bodega, listo para vender', 'En proceso de venta':'Reservado por una cotización', 'Vendido':'Venta concretada, por entregar', 'En reparto':'Entregado al transportador', 'Recibido':'Con soporte de entrega'};
const FROM = {'En proceso de venta':['Disponible'], 'Vendido':['En proceso de venta', 'Disponible'], 'En reparto':['Vendido'], 'Recibido':['En reparto'], 'Disponible':['En proceso de venta']};
const STAGES = ['Pagado', 'En alistamiento', 'En ruta', 'Entregado'];

let state, serial;
function freshState() {
  state = {
    items: SEED.map((s) => ({...s, msgs: s.msgs.map((t) => ({from:'cliente', t})), status:'Nueva', respondedAt:null, quote:null, result:null, loss:null, autoAck: !!s.night})),
    orders: SEED_ORDERS.map((o) => ({...o, lines: o.lines.map((l) => ({...l}))})), units: [], cart: [], user: null, credit: {},
  };
  serial = {}; nowMin = 9 * 60 + 15;
  PRODUCTS.forEach((p) => { for (let i = 0; i < p.stock; i++) newUnit(p.sku, 'Conteo físico'); });
  // Ejemplos del V1.2 para que se vean los cinco estados
  moveUnits('FR-102', 2, 'En proceso de venta', 'S-103', 'Cotización enviada');
  moveUnits('FI-602', 4, 'Vendido', 'V-M118', 'Venta en mostrador · Taller Demo C');
  moveUnits('RE-501', 1, 'Vendido', 'V-M117', 'Venta · Taller Demo D'); moveUnits('RE-501', 1, 'En reparto', 'V-M117', 'Despacho', {extra:{carrier:'Ruta 10:00 a. m.'}});
  moveUnits('MO-202', 2, 'Vendido', 'V-M115', 'Venta · Taller Demo A'); moveUnits('MO-202', 2, 'En reparto', 'V-M115', 'Despacho', {extra:{carrier:'Ruta 3:00 p. m.'}}); moveUnits('MO-202', 2, 'Recibido', 'V-M115', 'Entrega', {extra:{soporte:'Guía RT-0412 · firma de Contacto Demo A'}});
}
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

// ---------- Persistencia de la demo (solo en este navegador) ----------
// Si los dos portales se abren desde la misma carpeta, comparten la demo: una cotización del
// portal comercial aparece en la bandeja del administrativo. En Artifacts cada página va por separado.
const STORE = 'carsystem-demo-v2';
const App = { render: () => {}, area: 'public' };
function save() { try { localStorage.setItem(STORE, JSON.stringify({v:2, nowMin, serial, items: state.items, orders: state.orders, units: state.units, cart: state.cart, user: state.user, credit: state.credit})); } catch (e) { /* almacenamiento no disponible: la demo sigue en memoria */ } }
function load() {
  freshState();
  try { const raw = localStorage.getItem(STORE); if (!raw) return; const d = JSON.parse(raw); if (d.v !== 2) return; Object.assign(state, {items:d.items, orders:d.orders, units:d.units, cart:d.cart || [], user:d.user || null, credit:d.credit || {}}); serial = d.serial || serial; nowMin = d.nowMin ?? nowMin; } catch (e) { freshState(); }
}
function commit() { save(); App.render(); }
function resetDemo() { try { localStorage.removeItem(STORE); } catch (e) {} freshState(); save(); App.render(); toast('Demo reiniciada con los datos originales.'); }
window.addEventListener('storage', (e) => { if (e.key === STORE) { const keepCart = state.cart, keepUser = state.user; load(); if (App.area === 'public') { state.cart = keepCart; state.user = keepUser; } App.render(); } });

// ---------- Precios (reglas del piloto) ----------
const isTaller = () => state.user && state.user.type === 'taller';
const unitPrice = (p, qty, taller = isTaller()) => taller && qty >= VOL_QTY ? Math.round(p.price * (1 - VOL_DISC)) : p.price;
function totals(lines = state.cart) {
  const sub = lines.reduce((s, l) => s + unitPrice(bySku(l.sku), l.qty) * l.qty, 0), list = lines.reduce((s, l) => s + bySku(l.sku).price * l.qty, 0);
  const ship = lines.length ? (isTaller() ? 0 : SHIP_PART) : 0;
  return {sub, save: list - sub, ship, total: sub + ship};
}
const creditUsed = (u) => u ? (state.credit[u.email] ?? u.used ?? 0) : 0;

// ---------- Pedidos ----------
function advanceOrder(o) {
  o.status = Math.min(3, o.status + 1);
  if (o.status === 2) o.lines.forEach((l) => moveUnits(l.sku, l.qty, 'En reparto', o.id, 'Despacho', {extra:{carrier: o.route ? o.route.replace('ruta de las ', 'Ruta ') : 'Ruta'}}));
  if (o.status === 3) o.lines.forEach((l) => moveUnits(l.sku, l.qty, 'Recibido', o.id, 'Entrega', {extra:{soporte:`Firma digital del cliente · guía ${o.id}-G`}}));
  toast(`Pedido ${o.id}: ${STAGES[o.status]}. ${o.status >= 2 ? 'Inventario actualizado. ' : ''}Aviso al cliente por WhatsApp (simulado).`);
  commit();
}
function tracker(o) { return el('ol', {class:'track', 'aria-label':`Estado: ${STAGES[o.status]}`}, ...STAGES.map((s, i) => el('li', {class: i < o.status ? 'done' : i === o.status ? 'on' : ''}, el('i', {}), el('span', {}, s)))); }

// ---------- Solicitudes y tiempos de respuesta ----------
const waited = (it) => (it.respondedAt ?? nowMin) - Math.max(it.arrived, it.night || it.arrived < 8 * 60 ? 8 * 60 : it.arrived);
const whoOf = (it) => it.client ? CLIENTS[it.client].name : it.who || 'Cliente sin identificar';
const visible = () => state.items.filter((it) => it.arrived <= nowMin || it.night);
function slaInfo(it) {
  if (it.status === 'Pedido') return {text:'Pagado · alistar', tone:'ok', key:'pedido'};
  if (it.status !== 'Nueva') { const w = waited(it); return {text:`Respondida en ${w} min`, tone: w <= SLA ? 'ok' : 'bad', key:'resp', w}; }
  if (it.arrived > nowMin) return null;
  if (!isOpen() && (it.night || it.arrived >= 18 * 60 || it.arrived < 8 * 60 || it.autoAck)) return {text:'Acuse automático enviado', tone:'steel', key:'ack'};
  const w = Math.max(0, waited(it)), tone = w < SLA / 2 ? 'ok' : w <= SLA ? 'warn' : 'bad';
  return {text: w <= SLA ? `${SLA - w} min para la meta` : `Vencida hace ${w - SLA} min`, tone, key: tone === 'ok' ? 'ontime' : tone === 'warn' ? 'due' : 'late', w};
}
const slaChip = (it) => { const s = slaInfo(it); return s ? chip(s.text, s.tone) : null; };
function kpis() {
  const resp = state.items.filter((i) => i.respondedAt !== null), fast = resp.filter((i) => waited(i) <= SLA).length;
  const closed = state.items.filter((i) => i.status === 'Cerrada'), won = closed.filter((i) => i.result === 'Ganada').length;
  const vis = visible(), ident = vis.filter((i) => i.client || i.who).length, withOrigin = vis.filter((i) => i.cmp).length;
  const web = state.orders.filter((o) => o.channel === 'Web');
  return {
    fast: {label:'Respondidas en 60 min o menos', val: resp.length ? fast / resp.length * 100 : null, base: BASE.fast, goal: 50, n: resp.length},
    conv: {label:'Conversión de las cerradas', val: closed.length ? won / closed.length * 100 : null, base: BASE.conv, goal: 52, n: closed.length},
    attr: {label:'Solicitudes con origen registrado', val: vis.length ? withOrigin / vis.length * 100 : null, base: BASE.attr, goal: 50, n: vis.length},
    ident: {label:'Solicitudes con cliente identificado', val: vis.length ? ident / vis.length * 100 : null, base: BASE.ident, goal: 90, n: vis.length},
    web: {label:'Ventas digitales hoy', count: web.length, total: web.reduce((s, o) => s + o.total, 0)},
    avgResp: resp.length ? Math.round(resp.reduce((s, i) => s + waited(i), 0) / resp.length) : null,
    closed, won, resp, vis,
  };
}

// ---------- Superposiciones comunes (modal, panel lateral, aviso) ----------
function mountOverlays() {
  document.body.append(
    el('div', {class:'scrim', id:'scrim', hidden:true}),
    el('aside', {class:'drawer', id:'drawer', 'aria-labelledby':'h-drawer', hidden:true},
      el('div', {class:'drawer-head'}, el('h2', {id:'h-drawer'}, 'Su carrito'), el('button', {class:'x', type:'button', id:'drawer-x', 'aria-label':'Cerrar carrito'}, '×')),
      el('div', {class:'drawer-body', id:'drawer-body'}), el('div', {class:'drawer-foot', id:'drawer-foot'})),
    el('div', {class:'modal', id:'modal', role:'dialog', 'aria-modal':'true', 'aria-labelledby':'modal-title', hidden:true},
      el('div', {class:'modal-box'}, el('div', {class:'modal-head'}, el('h2', {id:'modal-title'}, '—'), el('button', {class:'x', type:'button', id:'modal-x', 'aria-label':'Cerrar'}, '×')), el('div', {class:'modal-body', id:'modal-body'}))),
    el('div', {class:'toast', id:'toast', role:'status', hidden:true}));
  $('#drawer-x').addEventListener('click', closeDrawer);
  $('#modal-x').addEventListener('click', () => { state.pending = null; closeModal(); });
  $('#scrim').addEventListener('click', () => { closeDrawer(); closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeDrawer(); closeModal(); } });
}
const openDrawer = () => { $('#scrim').hidden = false; $('#drawer').hidden = false; $('#drawer-x').focus(); };
const closeDrawer = () => { $('#drawer').hidden = true; if ($('#modal').hidden) $('#scrim').hidden = true; };
function openModal(title, nodes, wide) { $('#modal-title').textContent = title; $('#modal-body').replaceChildren(...nodes.filter(Boolean)); $('#modal').classList.toggle('wide', !!wide); $('#scrim').hidden = false; $('#modal').hidden = false; const f = $('#modal-body').querySelector('input:not([type=hidden]):not([disabled]), select, button'); if (f) f.focus(); }
function closeModal() { $('#modal').hidden = true; if ($('#drawer').hidden) $('#scrim').hidden = true; }

// Selector de hora simulada (toda propuesta lo ofrece en su panel de demostración)
function bindSimTime(sel) {
  const s = $(sel); if (!s) return;
  s.replaceChildren(...SIM_TIMES.map(([v, t]) => el('option', {value:v}, t)));
  const cur = SIM_TIMES.find(([v]) => { const [h, m] = v.split(':').map(Number); return h * 60 + m === nowMin; }); if (cur) s.value = cur[0];
  s.addEventListener('change', (e) => { const [h, m] = e.target.value.split(':').map(Number); nowMin = h * 60 + m; commit(); if (typeof chatStart === 'function' && $('#chat-body')) chatStart(); });
}

// Íconos declarativos en el marcado: <span data-ico="cart"></span>
function hydrateIcons(root = document) { $$('[data-ico]', root).forEach((n) => { if (!n.querySelector('.ico')) n.prepend(icon(n.dataset.ico, Number(n.dataset.size) || 18)); }); }

// Rutas por hash: <section data-view="x"> y enlaces [data-nav="x"]
function router(views, onChange) {
  const go = () => {
    const h = location.hash.slice(1).split('?')[0], v = views.includes(h) ? h : views[0];
    $$('section[data-view], div[data-view]').forEach((s) => { s.hidden = s.dataset.view !== v; });
    $$('[data-nav]').forEach((a) => { if (a.dataset.nav === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.body.dataset.page = v; window.scrollTo(0, 0); if (onChange) onChange(v);
  };
  window.addEventListener('hashchange', go); go();
}

const SKIN = {
  commerceFile: '/',
  navOpts: {groups:true, icons:true},
  render() {
    const vis = visible(), sl = vis.map(slaInfo).filter(Boolean), c = counts();
    const cell = (href, n, t, tone) => UI.allowed && !UI.allowed.has(href.slice(1)) ? null : el('a', {href, class:tone}, el('b', {class:'num'}, String(n)), el('span', {}, t));
    $('#pulse').replaceChildren(...[
      cell('#tiempos', sl.filter((s) => s.key === 'late').length, 'Vencidas', 'bad'), cell('#bandeja', c.bandeja, 'Por atender', 'steel'),
      cell('#despachos', c.despachos, 'Por despachar o en ruta', 'steel'), cell('#inventario', c.inventario, 'Referencias a reponer', c.inventario ? 'warn' : 'ok')].filter(Boolean));
  },
  onRoute(v) {
    // El lector se muda entre el centro de control y la vista de lectura: un solo componente, un solo registro.
    const scan = $('.mini-scan .pb'), full = $('#scanner-full');
    if (!scan || !full) return;
    const parts = ['#inv-modes', '#inv-extra', '.scanbox', '#inv-log'].map((s) => $(s));
    if (v === 'lector') { full.prepend(...parts); $('.mini-scan').hidden = true; } else if (v === 'resumen') { scan.append(...parts); $('.mini-scan').hidden = false; }
  },
};
// ===== Motor del portal administrativo =====
// Cada propuesta compone sus pantallas con los contenedores que necesita; el motor llena los que existan.
App.area = 'admin';
const ADMIN_NAV = [
  {group:'Gerencia', items:[['resumen', 'Dashboard gerencial', 'grid', 'Indicadores comerciales y rendimiento del piloto frente a la línea base.'], ['indicadores', 'Indicadores de rendimiento', 'chart', 'Cumplimiento de metas, embudo y desempeño por canal.'], ['campanas', 'Medición de campañas', 'megaphone', 'Origen de cada solicitud y venta, por código de campaña.']]},
  {group:'Comercial', items:[['bandeja', 'Bandeja de asesores', 'inbox', 'Todas las solicitudes en un solo lugar, con el reloj de 60 minutos.'], ['cotizaciones', 'Gestión de cotizaciones', 'doc', 'Listado completo con filtros por estado, canal y cliente.'], ['tiempos', 'Tiempos de respuesta', 'clock', 'Control del acuerdo de servicio: primera respuesta con precio en 60 minutos.'], ['seguimiento', 'Seguimiento comercial', 'follow', 'Cotizaciones abiertas, recordatorios y cierre con motivo.']]},
  {group:'Operación', items:[['inventario', 'Inventario', 'box', 'Existencias por referencia y trazabilidad de cada unidad.'], ['reservas', 'Reservas de productos', 'reserve', 'Unidades en proceso de venta por cotización o pedido.'], ['lector', 'Lectura de códigos', 'barcode', 'Lector en modo teclado: recibir, reservar, vender, despachar y entregar.'], ['despachos', 'Despachos', 'truck', 'Alistamiento, rutas de 10:00 y 3:00 y entrega con soporte.']]},
];
// Which rol_permiso section each view needs (any level: ver, editar or admin).
// The role's permissions come from the backend (/auth/me), the same table the API checks.
const VIEW_SECTION = {
  resumen:'tablero_gerencial', indicadores:'tablero_comercial', campanas:'tablero_marketing',
  bandeja:'bandeja', cotizaciones:'bandeja', seguimiento:'bandeja', tiempos:'tablero_operativo',
  inventario:'inventario_ajuste', reservas:'inventario_ajuste', lector:'inventario_ajuste', despachos:'inventario_ajuste',
};
const VIEW_META = Object.fromEntries(ADMIN_NAV.flatMap((g) => g.items.map(([id, t, ic, d]) => [id, {t, ic, d, g:g.group}])));
const UI = {filter:'Todos', sel:'S-101', qStatus:'Todas', qSearch:'', invQ:'', invLow:false, page:'resumen'};

// ---------- Utilidades de gráficos (HTML/SVG sin librerías) ----------
function bars(rows, {max, fmt = (v) => String(v), tone = 'steel'} = {}) {
  const m = max ?? Math.max(1, ...rows.map((r) => r.value));
  return el('div', {class:'bars'}, ...rows.map((r) => el('div', {class:'bar-row'}, el('span', {class:'bar-l'}, r.label), el('span', {class:'bar-t'}, el('i', {class:'tone-' + (r.tone || tone), style:`width:${Math.max(r.value ? 2 : 0, r.value / m * 100)}%`})), el('b', {class:'num bar-v'}, fmt(r.value)), r.note ? el('span', {class:'bar-n'}, r.note) : null)));
}
function seg(parts) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  return el('div', {class:'segwrap'}, el('div', {class:'seg-bar', role:'img', 'aria-label': parts.map((p) => `${p.label}: ${p.value}`).join(', ')}, ...parts.filter((p) => p.value).map((p) => el('i', {class:'tone-' + p.tone, style:`width:${p.value / total * 100}%`, title:`${p.label}: ${p.value}`}))),
    el('div', {class:'seg-legend'}, ...parts.map((p) => el('span', {}, el('i', {class:'tone-' + p.tone}), `${p.label} `, el('b', {class:'num'}, String(p.value))))));
}
function columns(data, {fmt = (v) => String(v), h = 140} = {}) {
  const m = Math.max(1, ...data.map((d) => d.value));
  return el('div', {class:'cols-chart', style:`--h:${h}px`}, ...data.map((d) => el('div', {class:'col'}, el('span', {class:'col-v num'}, fmt(d.value)), el('i', {class:'tone-' + (d.tone || 'steel'), style:`height:${d.value / m * 100}%`}), el('span', {class:'col-l'}, d.label))));
}
function donut(val, goal, label) {
  const v = val ?? 0, r = 42, c = 2 * Math.PI * r, g = goal / 100 * 360;
  const box = el('div', {class:'donut'}); box.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${r}" class="dn-track"/><circle cx="50" cy="50" r="${r}" class="dn-val" stroke-dasharray="${(v / 100 * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 50 50)"/><line x1="50" y1="2" x2="50" y2="14" class="dn-goal" transform="rotate(${g} 50 50)"/></svg>`;
  box.append(el('div', {class:'dn-c'}, el('b', {class:'num'}, val === null ? '—' : pct(val)), el('span', {}, label)));
  return box;
}
const kTone = (k) => k.val === null ? 'mute' : k.val >= k.goal ? 'ok' : k.val >= k.base ? 'warn' : 'bad';
function kpiCard(k) {
  if (SKIN.kpiCard) return SKIN.kpiCard(k);
  const v = k.val === null ? '—' : pct(k.val), d = k.val === null ? null : k.val - k.base;
  return el('div', {class:'kpi kpi-' + kTone(k)},
    el('span', {class:'kpi-l'}, k.label), el('div', {class:'kpi-v num'}, el('span', {class:'kpi-n'}, v), d === null ? null : el('span', {class:'kpi-d ' + (d >= 0 ? 'up' : 'down')}, `${d >= 0 ? '+' : ''}${(Math.round(d * 10) / 10).toLocaleString('es-CO')} pts`)),
    el('div', {class:'kpi-bar', 'aria-hidden':'true'}, el('i', {style:`width:${Math.min(100, k.val ?? 0)}%`}), el('s', {style:`left:${k.base}%`, title:'Línea base'}), el('u', {style:`left:${k.goal}%`, title:'Meta'})),
    el('span', {class:'kpi-b'}, `Línea base ${pct(k.base)} · meta ${pct(k.goal)}${k.n !== undefined ? ` · n = ${k.n}` : ''}`));
}

// ---------- Navegación ----------
function counts() {
  const vis = visible();
  return {
    bandeja: vis.filter((i) => i.status === 'Nueva' || i.status === 'Pedido').length,
    tiempos: vis.filter((i) => { const s = slaInfo(i); return s && s.key === 'late'; }).length,
    seguimiento: state.items.filter((i) => i.status === 'Cotizada').length,
    reservas: state.units.filter((u) => u.status === 'En proceso de venta').length,
    despachos: state.orders.filter((o) => o.status < 3).length + state.units.filter((u) => u.status === 'Vendido').length,
    inventario: PRODUCTS.filter((p) => avail(p.sku) <= p.min).length,
  };
}
function buildNav(box, {groups = true, icons = true} = {}) {
  if (!box) return;
  box.replaceChildren(...ADMIN_NAV.map((g) => el('div', {class:'nav-group'}, groups ? el('div', {class:'nav-label'}, g.group) : null, ...g.items.map(([id, t, ic]) => el('a', {href:'#' + id, 'data-nav':id, title:t}, icons ? icon(ic, 18) : null, el('span', {class:'nav-t'}, t), el('span', {class:'nav-c num', 'data-count':id}))))));
}
function renderCounts() { const c = counts(); $$('[data-count]').forEach((n) => { const v = c[n.dataset.count]; n.textContent = v ? String(v) : ''; n.dataset.tone = n.dataset.count === 'tiempos' || n.dataset.count === 'inventario' ? 'bad' : ''; }); }
function setTitle(v) { const m = VIEW_META[v]; if (!m) return; $$('.page-title').forEach((n) => { n.textContent = m.t; }); $$('.page-desc').forEach((n) => { n.textContent = m.d; }); $$('.page-group').forEach((n) => { n.textContent = m.g; }); document.title = `${m.t} · Carsystem Operaciones`; }

// ---------- Dashboard gerencial ----------
function renderDashboard() {
  const K = kpis();
  if ($('#kpis')) $('#kpis').replaceChildren(...[K.fast, K.conv, K.attr, K.ident].map(kpiCard), SKIN.salesCard ? SKIN.salesCard(K.web) : el('div', {class:'kpi'}, el('span', {class:'kpi-l'}, K.web.label), el('div', {class:'kpi-v num'}, String(K.web.count)), el('span', {class:'kpi-b'}, `${K.web.count} pedido${K.web.count === 1 ? '' : 's'} · ${cop(K.web.total)}`)));
  const vis = visible(), sl = vis.map(slaInfo).filter(Boolean);
  const cnt = (k) => sl.filter((s) => s.key === k).length;
  const slaParts = [{label:'A tiempo', value:cnt('ontime'), tone:'ok'}, {label:'Por vencer', value:cnt('due'), tone:'warn'}, {label:'Vencidas', value:cnt('late'), tone:'bad'}, {label:'Acuse automático', value:cnt('ack'), tone:'steel'}, {label:'Respondidas', value:cnt('resp'), tone:'navy'}];
  if ($('#dash-sla')) $('#dash-sla').replaceChildren(seg(slaParts), el('div', {class:'urgent'}, ...vis.filter((i) => i.status === 'Nueva').sort((a, b) => waited(b) - waited(a)).slice(0, 4).map((it) => el('a', {class:'urg', href:'#bandeja', onclick: () => { UI.sel = it.id; }}, el('span', {}, el('b', {}, whoOf(it)), el('small', {}, `${it.ch} · ${it.motive}`)), slaChip(it)))));
  const est = ['Pedido', 'Nueva', 'Cotizada', 'Cerrada'];
  if ($('#dash-status')) $('#dash-status').replaceChildren(bars([...est.map((s) => ({label: s === 'Pedido' ? 'Pedido web pagado' : s, value: vis.filter((i) => i.status === s).length, tone: s === 'Nueva' ? 'warn' : s === 'Pedido' ? 'ok' : s === 'Cotizada' ? 'steel' : 'navy'})), ...LOSS.filter((m) => K.closed.some((i) => i.loss === m)).map((m) => ({label:`Perdida · ${m}`, value: K.closed.filter((i) => i.loss === m).length, tone:'bad'}))]));
  if ($('#dash-origin')) $('#dash-origin').replaceChildren(bars(originRows()), el('p', {class:'note'}, 'Cada enlace de WhatsApp y cada pedido web lleva su código de origen; así se atribuye la venta.'));
  if ($('#dash-stock')) { const low = PRODUCTS.filter((p) => avail(p.sku) <= p.min).sort((a, b) => avail(a.sku) / a.min - avail(b.sku) / b.min);
    $('#dash-stock').replaceChildren(...(low.length ? low.map((p) => el('div', {class:'stock-row'}, photo(p.sku, true), el('span', {}, el('b', {}, p.name), el('small', {class:'mono'}, `${p.sku} · reposición ${p.repo} días`)), el('span', {class:'num stock-n'}, `${avail(p.sku)} / ${p.min}`), chip(avail(p.sku) === 0 ? 'Agotado' : 'Reponer', avail(p.sku) === 0 ? 'bad' : 'warn'))) : [el('p', {class:'muted'}, 'Todas las referencias están sobre el mínimo.')])); }
  if ($('#dash-units')) $('#dash-units').replaceChildren(unitFlow());
  if ($('#dash-sales')) { const by = {}; state.orders.forEach((o) => { const m = o.date.split(' ')[1]; by[m] = (by[m] || 0) + o.total; }); const order = ['jul', 'ago', 'sep', 'oct', 'nov'];
    $('#dash-sales').replaceChildren(columns(order.map((m) => ({label: m, value: by[m] || 0, tone: m === 'nov' ? 'orange' : 'steel'})), {fmt: (v) => v ? '$' + (v / 1e6).toLocaleString('es-CO', {maximumFractionDigits:2}) + ' M' : '—'}), el('p', {class:'note'}, 'Pedidos registrados en la demo (histórico de Taller Demo A y ventas web de hoy).')); }
  if ($('#dash-resp')) $('#dash-resp').replaceChildren(respSummary(K));
}
function respSummary(K) {
  return el('div', {class:'resp-sum'},
    el('div', {}, el('span', {class:'lbl'}, 'Promedio de primera respuesta'), el('b', {class:'num big'}, K.avgResp === null ? '—' : `${K.avgResp} min`), el('span', {class:'small muted'}, `Meta ${SLA} min · ${K.resp.length} respondidas`)),
    el('div', {}, el('span', {class:'lbl'}, 'Por qué importa'), el('p', {class:'small'}, 'En el expediente, responder en una hora o menos se asocia con un cierre de 77,8 %; entre 8 y 24 horas, con 15,6 %.')));
}
function originRows() {
  const origins = {}; visible().forEach((i) => { const k = i.cmp ? (i.cmp === 'WEB' ? `Web · ${i.origin}` : `${i.cmp} · ${CAMPAIGNS[i.cmp]}`) : 'Sin código de origen'; origins[k] = (origins[k] || 0) + 1; });
  return Object.entries(origins).sort((a, b) => b[1] - a[1]).map(([k, n]) => ({label:k, value:n, tone: k === 'Sin código de origen' ? 'mute' : 'steel'}));
}
function unitFlow() { return el('div', {class:'flow'}, ...ST.map((s) => el('div', {class:'flow-st tone-b-' + ST_TONE[s]}, el('b', {class:'num'}, String(state.units.filter((u) => u.status === s).length)), el('span', {}, s), el('small', {}, ST_NOTE[s])))); }

// ---------- Bandeja de asesores ----------
const CHANNELS = ['Todos', 'Pedidos web', 'Chat web', 'WhatsApp', 'Instagram', 'Facebook', 'Teléfono', 'Correo', 'Mostrador', 'Seguimiento'];
function renderInbox() {
  if ($('#inbox-filters')) $('#inbox-filters').replaceChildren(...CHANNELS.map((c) => el('button', {type:'button', class:'pill', 'aria-pressed': String(UI.filter === c), onclick: () => { UI.filter = c; renderInbox(); }}, c)));
  const box = $('#inbox'); if (!box) return;
  const order = (it) => it.status === 'Pedido' ? 0 : it.status === 'Nueva' ? 1 : it.status === 'Cotizada' ? 2 : 3;
  const list = visible().filter((it) => UI.filter === 'Todos' || (UI.filter === 'Seguimiento' ? it.status === 'Cotizada' : UI.filter === 'Pedidos web' ? it.status === 'Pedido' : it.ch === UI.filter))
    .sort((a, b) => order(a) - order(b) || a.arrived - b.arrived);
  box.replaceChildren(...(list.length ? list.map((it) => el('li', {}, el('button', {type:'button', 'aria-current': String(UI.sel === it.id), onclick: () => { UI.sel = it.id; renderInbox(); renderDetail(); if (SKIN.onSelect) SKIN.onSelect(); }},
    el('div', {class:'row1'}, el('span', {class:'who'}, whoOf(it)), el('span', {class:'when'}, (it.arrived < 0 ? 'Anoche ' : '') + hhmm(it.arrived))),
    el('div', {class:'snip'}, it.msgs.at(-1).t),
    el('div', {class:'row3'}, chip(it.ch, 'mute', 'chip-ch'), it.status === 'Pedido' ? null : chip(it.status === 'Cerrada' ? it.result : it.status, it.status === 'Nueva' ? 'navy' : it.status === 'Cotizada' ? 'steel' : it.result === 'Ganada' ? 'ok' : 'bad'), slaChip(it)))))
    : [el('li', {class:'empty'}, 'No hay solicitudes en este filtro.')]));
}
function renderDetail() {
  const box = $('#detail'); if (!box) return;
  const it = state.items.find((x) => x.id === UI.sel);
  if (!it) { box.replaceChildren(el('div', {class:'card empty'}, 'Elija una solicitud de la bandeja.')); return; }
  const c = it.client ? CLIENTS[it.client] : null, p = bySku(it.sku);
  const head = el('div', {class:'card d-head'},
    el('div', {class:'d-top'}, el('div', {}, el('span', {class:'mono muted'}, it.id), el('h2', {}, whoOf(it)), el('div', {class:'muted small'}, `${it.motive} · ${it.ch} · llegó ${it.arrived < 0 ? 'anoche a las ' : 'a las '}${hhmm(it.arrived)}`)),
      el('div', {class:'row-btns'}, slaChip(it), chip(it.cmp ? `Origen: ${it.cmp === 'WEB' ? it.origin : it.cmp + ' · ' + CAMPAIGNS[it.cmp]}` : `Origen: ${it.origin}`, 'steel'))),
    el('dl', {class:'ficha'},
      el('div', {}, el('dt', {}, 'Segmento'), el('dd', {}, c ? c.seg : (it.who ? 'Cuenta web' : 'Por identificar'))),
      el('div', {}, el('dt', {}, 'Vehículo o especialidad'), el('dd', {}, it.veh || (c ? c.veh : '—'))),
      el('div', {}, el('dt', {}, 'Zona'), el('dd', {}, c ? c.city : '—')),
      el('div', {}, el('dt', {}, 'Pago'), el('dd', {}, c ? c.pay : 'Contado')),
      el('div', {}, el('dt', {}, 'Datos personales'), el('dd', {}, (c && c.auth) || it.who ? 'Autorización registrada' : 'Sin autorización'))));
  const alerts = [];
  if (it.status === 'Pedido') alerts.push(el('div', {class:'alert alert-ok'}, 'Pedido pagado en línea. No requiere cotización: pasa directo a bodega para alistar.'));
  else {
    if (!(c && c.auth) && !it.who) alerts.push(el('div', {class:'alert alert-warn'}, 'Pida la autorización de tratamiento de datos (Ley 1581 de 2012) en la primera respuesta.'));
    if (it.autoAck) alerts.push(el('div', {class:'alert alert-steel'}, 'El asistente ya envió el acuse fuera de horario y prometió respuesta desde las 8:00 a. m.'));
    if (p && avail(p.sku) <= p.min) alerts.push(el('div', {class:'alert alert-bad'}, `${p.sku} está en el mínimo o por debajo (${avail(p.sku)} disponibles, mínimo ${p.min}). Confirme con bodega antes de prometer; reposición en ${p.repo} días.`));
    if (p && p.fits === 'confirmar') alerts.push(el('div', {class:'alert alert-warn'}, 'Batería: confirme polaridad y borne con el cliente antes de enviar precio (evita casos como PQR-02).'));
  }
  const thread = el('div', {class:'card thread'}, el('h3', {}, 'Conversación'), ...it.msgs.map((m) => el('div', {class:'msg ' + (m.from === 'cliente' ? 'in' : 'out')}, m.t)));
  box.replaceChildren(head, ...alerts, thread, it.status === 'Pedido' ? orderCard(it) : it.status === 'Nueva' ? quoteForm(it) : it.status === 'Cotizada' ? resultForm(it) : closedCard(it));
}
function orderCard(it) {
  const o = state.orders.find((x) => x.id === it.order); if (!o) return el('div');
  return el('div', {class:'card form-card'}, el('h3', {}, `Pedido ${o.id} · ${cop(o.total)}`),
    ...o.lines.map((l) => el('div', {class:'kv small'}, el('span', {}, `${l.qty} × ${bySku(l.sku).name} (${l.sku})`), el('b', {}, unitsBy(l.sku, 'Vendido', o.id).length + unitsBy(l.sku, 'En reparto', o.id).length + unitsBy(l.sku, 'Recibido', o.id).length >= l.qty ? 'Unidades asignadas' : 'Asignación parcial'))),
    el('div', {class:'small muted'}, `Pago: ${o.pay} · Entrega: ${o.route}`), tracker(o),
    o.status < 3 ? el('button', {class:'btn btn-steel', onclick: () => advanceOrder(o)}, `Marcar: ${STAGES[o.status + 1]}`) : el('div', {class:'alert alert-ok'}, 'Entregado. Encuesta de satisfacción enviada.'));
}
function quoteForm(it) {
  const c = it.client ? CLIENTS[it.client] : null;
  const skuSel = el('select', {id:'q-sku'}, ...PRODUCTS.map((p) => el('option', {value:p.sku, selected: p.sku === it.sku}, `${p.sku} · ${p.name}`)));
  const qty = el('input', {id:'q-qty', type:'number', min:'1', value:String(it.qty || 1)});
  const disc = el('input', {id:'q-disc', type:'number', min:'0', max:'30', value: c && c.seg === 'Taller' && (it.qty || 1) >= VOL_QTY ? '5' : '0'});
  const flete = el('input', {id:'q-flete', type:'number', min:'0', step:'1000', value: c && c.seg === 'Taller' ? '0' : String(SHIP_PART)});
  const prev = el('div', {class:'preview', id:'q-prev'}), warn = el('div', {class:'warns'}), tot = el('div', {class:'q-total'});
  const build = () => {
    const p = bySku(skuSel.value), q = Math.max(1, Number(qty.value) || 1), d = Math.max(0, Number(disc.value) || 0), f = Math.max(0, Number(flete.value) || 0);
    const sub = p.price * q * (1 - d / 100), total = sub + f, [st] = stockState(p), noStock = q > avail(p.sku);
    warn.replaceChildren(...[d > 5 ? el('div', {class:'alert alert-warn'}, `Descuento de ${d} %: requiere aprobación de coordinación.`) : null, noStock ? el('div', {class:'alert alert-bad'}, `Solo hay ${avail(p.sku)} unidades disponibles. Ofrezca entrega parcial o pedido al proveedor (${p.repo} días).`) : null].filter(Boolean));
    tot.replaceChildren(el('span', {}, 'Total cotizado'), el('b', {class:'num'}, cop(total)));
    prev.textContent = `Hola${c ? ' ' + (c.seg === 'Taller' ? c.name : c.name.split(' ')[0]) : ''}, le comparto la cotización de Carsystem:\n\n${q} × ${p.name} (${p.sku}, ${p.brand})\nCompatible: ${p.compat}\nPrecio unitario: ${cop(p.price)}${d ? `  ·  descuento ${d} %` : ''}\nSubtotal: ${cop(sub)}\nDomicilio: ${f ? cop(f) : 'sin costo'}\nTotal: ${cop(total)} (IVA incluido)\n\nDisponibilidad: ${noStock ? 'parcial, le confirmo' : st.replace(/ \(\d+\)/, '')}\nEntrega: ${route()}\nGarantía: ${p.warranty} meses · Validez: 3 días\n\nPague en línea con este enlace: carsystem.co/pagar/[código] (simulado)`;
  };
  [skuSel, qty, disc, flete].forEach((n) => n.addEventListener('input', build)); build();
  return el('div', {class:'card form-card'}, el('div', {class:'d-top'}, el('h3', {}, 'Cotización estándar'), it.sku ? chip(`Sugerencia del asistente: ${it.sku}`, 'steel') : chip('Sin referencia clara: revise el vehículo', 'warn')),
    el('div', {class:'quote-grid'}, el('label', {class:'f', for:'q-sku'}, 'Referencia', skuSel), el('label', {class:'f', for:'q-qty'}, 'Cantidad', qty), el('label', {class:'f', for:'q-disc'}, 'Descuento (%)', disc), el('label', {class:'f', for:'q-flete'}, 'Domicilio (COP)', flete)),
    warn, tot, el('details', {class:'prev-wrap', open:true}, el('summary', {}, 'Vista previa del mensaje, con enlace de pago'), prev),
    el('div', {class:'row-btns'}, el('button', {class:'btn btn-primary', onclick: () => sendQuote(it, prev.textContent, skuSel.value, Number(qty.value) || 1)}, `Enviar por ${['Mostrador', 'Teléfono', 'Web', 'Chat web'].includes(it.ch) ? 'WhatsApp' : it.ch}`), el('span', {class:'muted small'}, 'Queda registrada con cliente, vehículo, referencia, canal y origen. Las unidades pasan a En proceso de venta.')));
}
function sendQuote(it, text, sku, qty) {
  if (!isOpen()) { toast('Fuera de horario: la cotización se programa para las 8:00 a. m. Cambie la hora simulada para enviarla ahora.'); return; }
  it.msgs.push({from:'asesor', t:text}); it.status = 'Cotizada'; it.respondedAt = nowMin; it.quote = {sku, qty, value: bySku(sku).price * qty};
  moveUnits(sku, qty, 'En proceso de venta', it.id, 'Cotización enviada');
  toast(`Cotización enviada en ${waited(it)} min. Recordatorio de seguimiento programado a 24 h.`, 'ok');
  commit();
}
function markWon(it) { it.status = 'Cerrada'; it.result = 'Ganada'; if (!it.quote) it.quote = {value:0}; if (it.quote.sku) moveUnits(it.quote.sku, it.quote.qty, 'Vendido', it.id, 'Venta confirmada', {from:'En proceso de venta'}); toast('Venta registrada una sola vez. Pasa a bodega para alistar en la ' + route() + '.', 'ok'); commit(); }
function markLost(it, motivo) { if (!motivo) { toast('Elija el motivo de pérdida: es obligatorio.', 'bad'); return false; } it.status = 'Cerrada'; it.result = 'Perdida'; it.loss = motivo; if (it.quote && it.quote.sku) moveUnits(it.quote.sku, it.quote.qty, 'Disponible', null, 'Cotización perdida: se libera', {from:'En proceso de venta', ref: it.id}); commit(); return true; }
const lossSelect = (id) => el('select', {id, class:'inp'}, el('option', {value:''}, 'Motivo si se perdió'), ...LOSS.map((m) => el('option', {}, m)));
function resultForm(it) {
  const motivo = lossSelect('r-mot');
  return el('div', {class:'card form-card'}, el('h3', {}, 'Seguimiento y resultado'),
    el('div', {class:'alert alert-steel'}, 'Si el cliente no responde, el sistema le recuerda a las 24 y 48 h. El motivo lo registra quien atendió.'),
    el('div', {class:'row-btns'}, el('button', {class:'btn btn-steel', onclick: () => markWon(it)}, 'Marcar ganada'), motivo, el('button', {class:'btn', onclick: () => { if (!markLost(it, motivo.value)) motivo.focus(); }}, 'Marcar perdida')));
}
function closedCard(it) { return el('div', {class:`alert ${it.result === 'Ganada' ? 'alert-ok' : 'alert-bad'}`}, it.result === 'Ganada' ? `Ganada${it.quote && it.quote.value ? ' por ' + cop(it.quote.value) : ''}. Siguiente paso: alistamiento y aviso de entrega al cliente.` : `Perdida · motivo: ${it.loss}. Queda en el tablero para la revisión semanal.`); }
const openItem = (id) => { UI.sel = id; location.hash = '#bandeja'; renderInbox(); renderDetail(); };

// ---------- Gestión de cotizaciones ----------
function renderQuotes() {
  const box = $('#quotes-table'); if (!box) return;
  const sts = ['Todas', 'Nueva', 'Cotizada', 'Ganada', 'Perdida', 'Pedido'];
  if ($('#quotes-filters')) $('#quotes-filters').replaceChildren(...sts.map((s) => el('button', {type:'button', class:'pill', 'aria-pressed': String(UI.qStatus === s), onclick: () => { UI.qStatus = s; renderQuotes(); }}, s, el('small', {class:'num'}, String(qFilter(s, '').length)))));
  const list = qFilter(UI.qStatus, UI.qSearch);
  box.replaceChildren(el('thead', {}, el('tr', {}, ...['Solicitud', 'Cliente', 'Canal', 'Referencia', 'Valor', 'Estado', 'Tiempo', 'Origen'].map((h, i) => el('th', {class: i === 4 ? 'n' : ''}, h)))),
    el('tbody', {}, ...(list.length ? list.map((it) => { const st = it.status === 'Cerrada' ? it.result : it.status === 'Pedido' ? 'Pedido web' : it.status;
      return el('tr', {class:'click', tabindex:'0', onclick: () => openItem(it.id), onkeydown: (e) => { if (e.key === 'Enter') openItem(it.id); }},
        el('td', {class:'mono'}, it.id), el('td', {}, el('b', {}, whoOf(it)), el('div', {class:'small muted'}, it.motive)), el('td', {}, it.ch), el('td', {class:'mono'}, (it.quote && it.quote.sku) || it.sku || '—'),
        el('td', {class:'n num'}, it.quote && it.quote.value ? cop(it.quote.value) : '—'), el('td', {}, chip(st, st === 'Nueva' ? 'navy' : st === 'Cotizada' ? 'steel' : st === 'Ganada' || st === 'Pedido web' ? 'ok' : 'bad')), el('td', {}, slaChip(it)), el('td', {class:'small muted'}, it.cmp ? (it.cmp === 'WEB' ? 'Web' : it.cmp) : 'Sin código')); })
      : [el('tr', {}, el('td', {colspan:'8', class:'empty'}, 'Sin resultados para ese filtro.'))])));
  if ($('#quotes-sum')) { const open = state.items.filter((i) => i.status === 'Cotizada'); $('#quotes-sum').replaceChildren(el('span', {}, `${list.length} solicitudes`), el('span', {}, 'Valor en proceso ', el('b', {class:'num'}, cop(open.reduce((s, i) => s + (i.quote ? i.quote.value : 0), 0))))); }
}
function qFilter(s, q) {
  q = (q || '').toLowerCase();
  return visible().filter((it) => (s === 'Todas' || (s === 'Ganada' || s === 'Perdida' ? it.result === s : s === 'Pedido' ? it.status === 'Pedido' : it.status === s)) && (!q || `${it.id} ${whoOf(it)} ${it.ch} ${it.sku || ''} ${it.motive}`.toLowerCase().includes(q))).sort((a, b) => b.arrived - a.arrived);
}

// ---------- Tiempos de respuesta ----------
function renderTimes() {
  const K = kpis();
  if ($('#sla-stats')) $('#sla-stats').replaceChildren(kpiCard(K.fast), respSummary(K));
  const board = $('#sla-board'); if (board) {
    const cols = [['late', 'Vencidas', 'bad'], ['due', 'Por vencer', 'warn'], ['ontime', 'A tiempo', 'ok'], ['ack', 'Acuse fuera de horario', 'steel'], ['resp', 'Respondidas', 'navy']];
    const vis = visible().filter((i) => i.status !== 'Pedido');
    board.replaceChildren(...cols.map(([k, t, tone]) => { const its = vis.filter((i) => { const s = slaInfo(i); return s && s.key === k; });
      return el('div', {class:'lane lane-' + tone}, el('div', {class:'lane-h'}, el('span', {}, t), el('b', {class:'num'}, String(its.length))), ...its.map((it) => el('button', {class:'lane-c', type:'button', onclick: () => openItem(it.id)}, el('b', {}, whoOf(it)), el('span', {class:'small muted'}, `${it.ch} · ${it.motive}`), el('div', {class:'lane-f'}, el('span', {class:'mono small'}, it.id), slaChip(it)))), its.length ? null : el('p', {class:'lane-e'}, 'Sin solicitudes')); }));
  }
  if ($('#sla-hist')) { const ws = state.items.filter((i) => i.respondedAt !== null || i.status === 'Nueva').filter((i) => i.arrived <= nowMin || i.night).map((i) => Math.max(0, waited(i)));
    const b = [['≤ 15 min', (w) => w <= 15, 'ok'], ['16–30', (w) => w > 15 && w <= 30, 'ok'], ['31–60', (w) => w > 30 && w <= 60, 'warn'], ['61–120', (w) => w > 60 && w <= 120, 'bad'], ['> 120', (w) => w > 120, 'bad']];
    $('#sla-hist').replaceChildren(columns(b.map(([l, f, t]) => ({label:l, value: ws.filter(f).length, tone:t}))), el('p', {class:'note'}, 'Espera actual o tiempo hasta la primera respuesta, contando desde la apertura (8:00 a. m.) para lo que llegó de noche.')); }
  if ($('#sla-channel')) $('#sla-channel').replaceChildren(channelTable());
}
function channelTable() {
  const chs = [...new Set(visible().map((i) => i.ch))];
  return el('table', {class:'table'}, el('thead', {}, el('tr', {}, el('th', {}, 'Canal'), el('th', {class:'n'}, 'Solicitudes'), el('th', {class:'n'}, 'Respondidas'), el('th', {class:'n'}, '≤ 60 min'), el('th', {class:'n'}, 'Espera prom.'))),
    el('tbody', {}, ...chs.map((c) => { const its = visible().filter((i) => i.ch === c), r = its.filter((i) => i.respondedAt !== null), f = r.filter((i) => waited(i) <= SLA).length, avg = its.length ? Math.round(its.reduce((s, i) => s + Math.max(0, waited(i)), 0) / its.length) : 0;
      return el('tr', {}, el('td', {}, c), el('td', {class:'n num'}, String(its.length)), el('td', {class:'n num'}, String(r.length)), el('td', {class:'n num'}, r.length ? pct(f / r.length * 100) : '—'), el('td', {class:'n num'}, `${avg} min`)); })));
}

// ---------- Seguimiento comercial ----------
function renderFollow() {
  const box = $('#follow-list'); if (!box) return;
  const open = state.items.filter((i) => i.status === 'Cotizada');
  box.replaceChildren(...(open.length ? open.map((it) => { const mot = lossSelect('fm-' + it.id), age = nowMin - (it.respondedAt ?? nowMin);
    return el('div', {class:'follow'}, el('div', {class:'f-main'}, el('div', {class:'d-top'}, el('div', {}, el('b', {}, whoOf(it)), el('div', {class:'small muted'}, `${it.id} · ${it.ch} · ${(it.quote && it.quote.sku) || 'sin referencia'}`)), el('b', {class:'num'}, it.quote && it.quote.value ? cop(it.quote.value) : '—')),
      el('div', {class:'f-tl'}, el('span', {class:'on'}, `Cotizada hace ${age} min`), el('span', {}, 'Recordatorio 24 h'), el('span', {}, 'Recordatorio 48 h'))),
      el('div', {class:'row-btns'}, el('button', {class:'btn btn-sm btn-steel', onclick: () => markWon(it)}, 'Ganada'), mot, el('button', {class:'btn btn-sm', onclick: () => markLost(it, mot.value)}, 'Perdida'), el('button', {class:'link small', onclick: () => openItem(it.id)}, 'Abrir conversación'))); })
    : [el('div', {class:'empty'}, el('p', {}, 'No hay cotizaciones abiertas. Envíe una desde la bandeja para verla aquí.'), el('a', {class:'btn btn-sm', href:'#bandeja'}, 'Ir a la bandeja'))]));
  const closed = state.items.filter((i) => i.status === 'Cerrada');
  if ($('#follow-closed')) $('#follow-closed').replaceChildren(...(closed.length ? closed.map((it) => el('div', {class:'kv small closed-row'}, el('span', {}, el('b', {}, whoOf(it)), ` · ${it.id}`), chip(it.result === 'Ganada' ? `Ganada${it.quote && it.quote.value ? ' · ' + cop(it.quote.value) : ''}` : `Perdida · ${it.loss}`, it.result === 'Ganada' ? 'ok' : 'bad'))) : [el('p', {class:'muted small'}, 'Aún no hay cierres registrados hoy.')]));
  if ($('#follow-loss')) { const c = closed.filter((i) => i.loss); $('#follow-loss').replaceChildren(c.length ? bars(LOSS.map((m) => ({label:m, value:c.filter((i) => i.loss === m).length, tone:'bad'}))) : el('p', {class:'muted small'}, 'Sin pérdidas registradas. El motivo es obligatorio al cerrar una cotización perdida.')); }
}

// ---------- Indicadores de rendimiento ----------
function renderIndicators() {
  const K = kpis();
  if ($('#ind-kpis')) $('#ind-kpis').replaceChildren(...[K.fast, K.conv, K.attr, K.ident].map((k) => SKIN.indicatorCard ? SKIN.indicatorCard(k) : el('div', {class:'ind'}, donut(k.val, k.goal, 'actual'), el('div', {}, el('b', {}, k.label), el('span', {class:'small muted'}, `Línea base ${pct(k.base)} · meta ${pct(k.goal)}`), chip(k.val === null ? 'Sin datos aún' : k.val >= k.goal ? 'Cumple la meta' : k.val >= k.base ? 'Mejora sobre la base' : 'Bajo la línea base', kTone(k))))));
  const vis = visible();
  if ($('#ind-funnel')) { const f = [['Solicitudes', vis.length], ['Respondidas', vis.filter((i) => i.respondedAt !== null).length], ['Cotizadas o cerradas', vis.filter((i) => i.status === 'Cotizada' || i.status === 'Cerrada').length], ['Ganadas', K.won]];
    $('#ind-funnel').replaceChildren(el('div', {class:'funnel'}, ...f.map(([l, v], i) => el('div', {class:'fn', style:`--w:${f[0][1] ? Math.max(8, v / f[0][1] * 100) : 8}%`}, el('i', {class: 'tone-' + ['navy', 'steel', 'steel', 'ok'][i]}), el('span', {}, l), el('b', {class:'num'}, String(v)))))); }
  if ($('#ind-channel')) $('#ind-channel').replaceChildren(channelTable());
  if ($('#ind-base')) $('#ind-base').replaceChildren(el('table', {class:'table'}, el('thead', {}, el('tr', {}, el('th', {}, 'Indicador'), el('th', {class:'n'}, 'Línea base'), el('th', {class:'n'}, 'Hoy'), el('th', {class:'n'}, 'Meta'), el('th', {}, 'Estado'))),
    el('tbody', {}, ...[K.fast, K.conv, K.attr, K.ident].map((k) => el('tr', {}, el('td', {}, k.label), el('td', {class:'n num'}, pct(k.base)), el('td', {class:'n num'}, k.val === null ? '—' : pct(k.val)), el('td', {class:'n num'}, pct(k.goal)), el('td', {}, chip(k.val === null ? 'Sin datos' : k.val >= k.goal ? 'Cumple' : k.val >= k.base ? 'Mejora' : 'Bajo base', kTone(k))))))),
    el('p', {class:'note'}, 'Línea base: julio a septiembre de 2026. Exactitud de inventario en el expediente: 44,7 % (la hoja marcaba 284 unidades cuando había 127).'));
}

// ---------- Campañas ----------
function renderCampaigns() {
  const box = $('#camp-table'); if (!box) return;
  const codes = [...Object.keys(CAMPAIGNS), 'WEB'];
  const rows = codes.map((c) => { const its = state.items.filter((i) => i.cmp === c && (i.arrived <= nowMin || i.night)), cl = its.filter((i) => i.status === 'Cerrada'), won = cl.filter((i) => i.result === 'Ganada'), sales = its.filter((i) => i.result === 'Ganada' || i.status === 'Pedido').reduce((s, i) => s + (i.quote ? i.quote.value : 0), 0);
    return {c, name: c === 'WEB' ? 'Sitio web (directo)' : CAMPAIGNS[c], n: its.length, cl: cl.length, won: won.length, sales, link: c.includes('-') && c.length > 6 ? `${SKIN.commerceFile || 'carsystem-comercial-A-premium-automotive.html'}?campaign=${c}` : null}; });
  box.replaceChildren(el('thead', {}, el('tr', {}, ...['Código', 'Campaña', 'Solicitudes', 'Cerradas', 'Ganadas', 'Conversión', 'Ventas atribuidas', 'Enlace de prueba'].map((h, i) => el('th', {class: i >= 2 && i <= 6 ? 'n' : ''}, h)))),
    el('tbody', {}, ...rows.map((r) => el('tr', {}, el('td', {class:'mono'}, r.c), el('td', {}, r.name), el('td', {class:'n num'}, String(r.n)), el('td', {class:'n num'}, String(r.cl)), el('td', {class:'n num'}, String(r.won)), el('td', {class:'n num'}, r.cl ? pct(r.won / r.cl * 100) : '—'), el('td', {class:'n num'}, r.sales ? cop(r.sales) : '—'), el('td', {}, r.link ? el('a', {class:'link small', href:r.link, target:'_blank', rel:'noopener'}, 'Abrir enlace') : el('span', {class:'muted small'}, '—'))))));
  if ($('#camp-chart')) $('#camp-chart').replaceChildren(bars(rows.filter((r) => r.n).sort((a, b) => b.n - a.n).map((r) => ({label: `${r.c}`, value:r.n, note:r.name, tone: r.c === 'WEB' ? 'navy' : 'steel'}))));
  if ($('#camp-attr')) { const K = kpis(); $('#camp-attr').replaceChildren(kpiCard(K.attr), el('p', {class:'note'}, 'Convención de códigos: CANAL-PÚBLICO-TEMA, en mayúsculas, sin tildes ni espacios. Los enlaces abren el portal comercial y crean la solicitud con su origen.')); }
}

// ---------- Inventario, reservas, lector y despachos ----------
function renderInventory() {
  if ($('#inv-flow')) $('#inv-flow').replaceChildren(unitFlow());
  const t = $('#inv-table'); if (t) {
    const q = UI.invQ.toLowerCase(), rows = PRODUCTS.filter((p) => (!q || `${p.sku} ${p.name} ${p.brand}`.toLowerCase().includes(q)) && (!UI.invLow || avail(p.sku) <= p.min));
    t.replaceChildren(el('thead', {}, el('tr', {}, el('th', {}, 'Referencia'), ...ST.map((s) => el('th', {class:'n'}, s === 'En proceso de venta' ? 'En proceso' : s)), el('th', {class:'n'}, 'Mínimo'), el('th', {}, 'Estado'))),
      el('tbody', {}, ...rows.map((p) => { const c = ST.map((s) => state.units.filter((u) => u.sku === p.sku && u.status === s).length), low = c[0] <= p.min;
        return el('tr', {class:'click', onclick: () => { $('#trace-q') && ($('#trace-q').value = p.sku); renderTrace(); }}, el('td', {}, el('div', {class:'prodcell'}, photo(p.sku, true), el('span', {}, el('b', {}, p.name), el('span', {class:'mono muted'}, p.sku)))), ...c.map((n, i) => el('td', {class:'n num ' + (i === 0 ? 'strong' : n ? '' : 'zero')}, String(n))), el('td', {class:'n num'}, String(p.min)), el('td', {}, low ? chip(c[0] === 0 ? 'Agotado' : `Reponer · ${p.repo} días`, c[0] === 0 ? 'bad' : 'warn') : chip('OK', 'ok'))); })));
  }
  renderTrace();
}
function renderTrace() {
  const box = $('#trace'); if (!box) return;
  const q = ($('#trace-q')?.value || '').trim().toUpperCase();
  if (!q) { box.replaceChildren(el('p', {class:'muted small'}, 'Escriba o lea un código para ver dónde está la unidad y por qué estados pasó.')); return; }
  const unit = state.units.find((u) => u.code === q);
  if (unit) { const lbl = el('div', {class:'label'}); lbl.innerHTML = barcode(unit.code); lbl.append(el('span', {class:'mono'}, unit.code), el('span', {class:'small'}, `${bySku(unit.sku).name} · Carsystem`));
    box.replaceChildren(el('div', {class:'trace'}, lbl, el('div', {}, el('div', {class:'row-btns'}, chip(unit.status, ST_TONE[unit.status]), unit.ref ? chip(unit.ref, 'mute') : null), el('ol', {class:'hist'}, ...unit.hist.slice().reverse().map((h) => el('li', {}, el('b', {}, h.s), el('span', {class:'small muted'}, `${h.t} · ${h.by}`))))))); return; }
  const p = bySku(q) || PRODUCTS.find((x) => q.length > 2 && x.name.toUpperCase().includes(q));
  if (!p) { box.replaceChildren(el('div', {class:'alert alert-warn'}, 'Código no reconocido.')); return; }
  const list = state.units.filter((u) => u.sku === p.sku);
  box.replaceChildren(el('div', {class:'units'}, el('b', {}, `${p.name} · ${list.length} unidades`), el('div', {class:'unit-grid'}, ...list.map((u) => el('button', {type:'button', class:'unit tone-b-' + ST_TONE[u.status], title:`${u.code} · ${u.status}`, onclick: () => { $('#trace-q').value = u.code; renderTrace(); }}, u.code.slice(-4))))));
}
function renderReservations() {
  const box = $('#res-table'); if (!box) return;
  const groups = {}; state.units.filter((u) => u.status === 'En proceso de venta').forEach((u) => { const k = `${u.ref}|${u.sku}`; (groups[k] = groups[k] || {ref:u.ref, sku:u.sku, units:[]}).units.push(u); });
  const rows = Object.values(groups);
  box.replaceChildren(el('thead', {}, el('tr', {}, ...['Reserva', 'Cliente', 'Referencia', 'Unidades', 'Desde', 'Acciones'].map((h, i) => el('th', {class: i === 3 ? 'n' : ''}, h)))),
    el('tbody', {}, ...(rows.length ? rows.map((g) => { const it = state.items.find((i) => i.id === g.ref), p = bySku(g.sku), since = g.units[0].hist.at(-1).t;
      return el('tr', {}, el('td', {class:'mono'}, g.ref || '—'), el('td', {}, it ? whoOf(it) : el('span', {class:'muted'}, 'Reserva manual')), el('td', {}, el('b', {}, p.name), el('div', {class:'mono small muted'}, g.sku)), el('td', {class:'n num'}, String(g.units.length)), el('td', {class:'small'}, since),
        el('td', {}, el('div', {class:'row-btns'}, el('button', {class:'btn btn-sm btn-steel', onclick: () => { const n = moveUnits(g.sku, g.units.length, 'Vendido', g.ref, 'Venta confirmada', {from:'En proceso de venta', ref:g.ref}); if (it && it.status === 'Cotizada') { it.status = 'Cerrada'; it.result = 'Ganada'; } toast(`${n} unidad(es) de ${g.sku} pasan a Vendido.`, 'ok'); commit(); }}, 'Confirmar venta'), el('button', {class:'btn btn-sm', onclick: () => { const n = moveUnits(g.sku, g.units.length, 'Disponible', null, 'Reserva liberada', {from:'En proceso de venta', ref:g.ref}); toast(`${n} unidad(es) de ${g.sku} vuelven a Disponible.`); commit(); }}, 'Liberar')))); })
      : [el('tr', {}, el('td', {colspan:'6', class:'empty'}, 'No hay unidades reservadas.'))])));
  if ($('#res-form') && !$('#res-form').childElementCount) {
    const sku = el('select', {class:'inp', id:'res-sku'}, ...PRODUCTS.map((p) => el('option', {value:p.sku}, `${p.sku} · ${p.name}`))), qty = el('input', {class:'inp', id:'res-qty', type:'number', min:'1', value:'1'}), ref = el('input', {class:'inp', id:'res-ref', placeholder:'S-104'});
    $('#res-form').append(el('form', {class:'res-form', onsubmit: (e) => { e.preventDefault(); const r = ref.value.trim().toUpperCase(); if (!r) { toast('Indique la cotización o pedido de la reserva.', 'bad'); ref.focus(); return; } const n = moveUnits(sku.value, Math.max(1, Number(qty.value) || 1), 'En proceso de venta', r, 'Reserva manual'); toast(n ? `${n} unidad(es) reservadas para ${r}.` : 'No hay unidades disponibles para reservar.', n ? 'ok' : 'bad'); commit(); }},
      el('label', {class:'f'}, 'Referencia', sku), el('label', {class:'f'}, 'Cantidad', qty), el('label', {class:'f'}, 'Cotización o pedido', ref), el('button', {class:'btn btn-navy', type:'submit'}, 'Reservar')));
  }
  if ($('#res-sum')) { const total = state.units.filter((u) => u.status === 'En proceso de venta'); $('#res-sum').replaceChildren(el('b', {class:'num'}, String(total.length)), el('span', {}, ' unidades reservadas · valor ', el('b', {class:'num'}, cop(total.reduce((s, u) => s + bySku(u.sku).price, 0))))); }
}
const MODES = [
  ['recibir', 'Recibir mercancía', 'Crea la unidad en Disponible e imprime su etiqueta'],
  ['reservar', 'Reservar para cotización', 'Disponible → En proceso de venta'],
  ['vender', 'Confirmar venta', 'En proceso o Disponible → Vendido'],
  ['despachar', 'Entregar al transportador', 'Vendido → En reparto'],
  ['entregar', 'Registrar entrega', 'En reparto → Recibido, con soporte'],
  ['consultar', 'Solo consultar', 'Estado e historial, sin cambios'],
];
const MODE_TO = {reservar:'En proceso de venta', vender:'Vendido', despachar:'En reparto', entregar:'Recibido'};
const inv = {mode:'despachar', log:[], lastSource:null, label:null};
function renderScanner() {
  if (!$('#inv-modes')) return;
  $('#inv-modes').replaceChildren(...MODES.map(([id, label, sub]) => el('label', {class:'mode', for:'m-' + id}, el('input', {type:'radio', name:'inv-mode', id:'m-' + id, value:id, checked: inv.mode === id, onchange: () => { inv.mode = id; renderScanExtra(); $('#scan-in').focus(); }}), el('span', {}, el('b', {}, label), el('small', {}, sub)))));
  renderScanExtra(); renderScanLog();
}
function renderScanExtra() {
  const box = $('#inv-extra'); if (!box) return; const m = inv.mode;
  const refIn = (ph) => el('label', {class:'f', for:'inv-ref'}, 'Referencia (cotización o pedido)', el('input', {id:'inv-ref', class:'inp', autocomplete:'off', placeholder: ph}));
  if (m === 'reservar' || m === 'vender') box.replaceChildren(refIn(m === 'reservar' ? 'S-104' : 'V-M120'));
  else if (m === 'despachar') box.replaceChildren(el('label', {class:'f', for:'inv-carrier'}, 'Transportador', el('select', {id:'inv-carrier', class:'inp'}, el('option', {}, 'Ruta 10:00 a. m.'), el('option', {}, 'Ruta 3:00 p. m.'), el('option', {}, 'Mensajería externa'))));
  else if (m === 'entregar') box.replaceChildren(el('label', {class:'f', for:'inv-proof'}, 'Soporte de entrega (obligatorio)', el('input', {id:'inv-proof', class:'inp', autocomplete:'off', placeholder:'Guía, nombre de quien recibe o foto de la firma'})));
  else box.replaceChildren();
}
function renderScanLog() {
  const r = $('#reader'); if (r) r.replaceChildren(el('span', {class:'reader-on'}, el('i', {}), 'Lector en modo teclado listo'), inv.lastSource ? chip(inv.lastSource === 'lector' ? 'Última lectura: lector' : inv.lastSource === 'simulado' ? 'Última lectura: simulada' : 'Última lectura: digitada', inv.lastSource === 'lector' ? 'ok' : 'steel') : null);
  const first = (sku, s) => state.units.find((u) => u.sku === sku && u.status === s);
  const samples = [['Producto', 'FR-101'], ['Disponible', (first('SU-301', 'Disponible') || {}).code], ['Vendido', (first('FI-602', 'Vendido') || {}).code], ['En reparto', (first('RE-501', 'En reparto') || {}).code], ['No existe', 'ZX-999']].filter(([, c]) => c);
  if ($('#inv-samples')) $('#inv-samples').replaceChildren(...samples.map(([t, c]) => el('button', {type:'button', class:'sample', title:t, onclick: () => scan(c, 'simulado')}, el('span', {class:'mono'}, c), el('small', {}, t))));
  if ($('#inv-log')) $('#inv-log').replaceChildren(...(inv.log.length ? inv.log.map((l) => el('li', {class: l.ok ? 'ok' : 'bad'}, el('span', {class:'mono'}, l.code), el('span', {}, l.text), el('small', {}, l.t))) : [el('li', {class:'muted small'}, 'Aún no hay lecturas en esta sesión.')]));
  if ($('#inv-label')) { if (inv.label) { const l = el('div', {class:'label'}); l.innerHTML = barcode(inv.label); l.append(el('span', {class:'mono'}, inv.label), el('span', {class:'small'}, `${bySku(inv.label.slice(0, 6)).name} · Carsystem`)); $('#inv-label').replaceChildren(el('span', {class:'small muted'}, 'Etiqueta lista para imprimir'), l); } else $('#inv-label').replaceChildren(el('span', {class:'small muted'}, 'Al recibir mercancía aparece aquí la etiqueta de la unidad.')); }
}
function logScan(ok, code, text) { inv.log.unshift({ok, code, text, t: hhmm(nowMin)}); inv.log = inv.log.slice(0, 12); }
function scan(raw, source) {
  const code = raw.trim().toUpperCase(); if (!code) return;
  inv.lastSource = source; const m = inv.mode;
  const unit = state.units.find((u) => u.code === code), prod = bySku(code);
  if (!unit && !prod) { logScan(false, code, 'Código no reconocido. Revise la etiqueta o regístrelo como producto nuevo.'); return renderScanLog(); }
  if (m === 'consultar') { if ($('#trace-q')) $('#trace-q').value = code; logScan(true, code, unit ? `Consulta: ${unit.status}` : `Consulta: ${avail(code)} disponibles`); renderTrace(); return renderScanLog(); }
  if (m === 'recibir') {
    if (!prod) { logScan(false, code, `${code} ya existe: para recibir, lea el código del producto (${unit.sku}), no el de una unidad.`); return renderScanLog(); }
    const u = newUnit(prod.sku, 'Recepción de proveedor'); inv.label = u.code; if ($('#trace-q')) $('#trace-q').value = u.code;
    logScan(true, u.code, `Recibida 1 unidad de ${prod.name}. Etiqueta lista para imprimir.`); return commit();
  }
  const to = MODE_TO[m], ref = ($('#inv-ref') && $('#inv-ref').value.trim().toUpperCase()) || null;
  const extra = m === 'despachar' ? {carrier: $('#inv-carrier').value} : m === 'entregar' ? {soporte: $('#inv-proof').value.trim()} : {};
  if (m === 'entregar' && !extra.soporte) { logScan(false, code, 'Falta el soporte de entrega: escriba la guía o quién recibe antes de leer.'); $('#inv-proof').focus(); return renderScanLog(); }
  if (unit) {
    if (!FROM[to].includes(unit.status)) { logScan(false, code, `Esta unidad está en "${unit.status}"; no puede pasar a "${to}".`); return renderScanLog(); }
    setStatus(unit, to, ref, MODES.find((x) => x[0] === m)[1], extra); if ($('#trace-q')) $('#trace-q').value = unit.code;
    logScan(true, code, `${bySku(unit.sku).name}: ${to}${unit.ref ? ' · ' + unit.ref : ''}`);
  } else {
    const n = moveUnits(prod.sku, 1, to, ref, MODES.find((x) => x[0] === m)[1], {extra});
    if (!n) { logScan(false, code, `No hay unidades de ${prod.sku} en ${FROM[to].join(' o ')} para pasar a "${to}".`); return renderScanLog(); }
    logScan(true, code, `1 unidad de ${prod.name}: ${to}${ref ? ' · ' + ref : ''}`);
  }
  if (m === 'entregar') $('#inv-proof').value = '';
  commit();
}
function bindScanner() {
  const input = $('#scan-in'); if (!input) return; let times = [];
  input.addEventListener('keydown', (e) => { times.push(performance.now()); if (e.key === 'Enter') { e.preventDefault(); const fast = times.length > 4 && (times.at(-1) - times[0]) / times.length < 35; scan(input.value, fast ? 'lector' : 'teclado'); input.value = ''; times = []; } });
  // Lector HID: las lecturas llegan aunque el cursor esté en otra parte de la vista
  let buf = '', lastT = 0;
  document.addEventListener('keydown', (e) => {
    if (!['lector', 'inventario', 'despachos'].includes(UI.page)) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(tag)) return;
    const now = performance.now(); if (now - lastT > 60) buf = ''; lastT = now;
    if (e.key === 'Enter') { if (buf.length >= 5) { if (UI.page !== 'lector') location.hash = '#lector'; scan(buf, 'lector'); } buf = ''; return; }
    if (e.key.length === 1) buf += e.key;
  });
}
function renderDispatch() {
  const ob = $('#disp-orders'); if (ob) { const pend = state.orders.filter((o) => o.status < 3);
    ob.replaceChildren(...(pend.length ? pend.map((o) => el('div', {class:'disp'}, el('div', {class:'d-top'}, el('div', {}, el('b', {}, `Pedido ${o.id}`), el('div', {class:'small muted'}, `${o.client && CLIENTS[o.client] ? CLIENTS[o.client].name : o.user || ''} · ${o.lines.map((l) => `${l.qty} × ${l.sku}`).join(', ')}`)), el('div', {class:'row-btns'}, chip(o.route ? o.route.replace('ruta de las ', 'Ruta ') : 'Sin ruta', 'steel'), el('b', {class:'num'}, cop(o.total)))), tracker(o), el('div', {class:'row-btns'}, el('button', {class:'btn btn-sm btn-steel', onclick: () => advanceOrder(o)}, `Marcar: ${STAGES[o.status + 1]}`), o.backorder ? chip('Asignación parcial: ' + o.backorder.join(', '), 'warn') : null)))
      : [el('div', {class:'empty'}, el('p', {}, 'No hay pedidos web por despachar.'), el('span', {class:'small muted'}, 'Haga una compra en el portal comercial para verla aquí.'))])); }
  const ub = $('#disp-units'); if (ub) {
    const grp = (status) => { const g = {}; state.units.filter((u) => u.status === status).forEach((u) => { const k = `${u.ref}|${u.sku}`; (g[k] = g[k] || {ref:u.ref, sku:u.sku, n:0, carrier:u.carrier}).n++; }); return Object.values(g); };
    const vend = grp('Vendido'), rep = grp('En reparto');
    ub.replaceChildren(el('h4', {}, `Por despachar (${vend.reduce((s, g) => s + g.n, 0)} unidades)`), ...vend.map((g) => { const sel = el('select', {class:'inp inp-sm'}, el('option', {}, 'Ruta 10:00 a. m.'), el('option', {}, 'Ruta 3:00 p. m.'), el('option', {}, 'Mensajería externa'));
      return el('div', {class:'disp-row'}, el('span', {}, el('b', {}, `${g.n} × ${bySku(g.sku).name}`), el('small', {class:'mono muted'}, `${g.sku} · ${g.ref || '—'}`)), sel, el('button', {class:'btn btn-sm btn-navy', onclick: () => { moveUnits(g.sku, g.n, 'En reparto', g.ref, 'Despacho', {extra:{carrier: sel.value}, ref:g.ref}); toast(`${g.n} unidad(es) en reparto · ${sel.value}.`, 'ok'); commit(); }}, 'Despachar')); }),
      vend.length ? null : el('p', {class:'muted small'}, 'Nada pendiente.'),
      el('h4', {}, `En reparto (${rep.reduce((s, g) => s + g.n, 0)} unidades)`), ...rep.map((g) => { const pr = el('input', {class:'inp inp-sm', placeholder:'Guía o quién recibe'});
        return el('div', {class:'disp-row'}, el('span', {}, el('b', {}, `${g.n} × ${bySku(g.sku).name}`), el('small', {class:'mono muted'}, `${g.sku} · ${g.ref || '—'} · ${g.carrier || ''}`)), pr, el('button', {class:'btn btn-sm', onclick: () => { if (!pr.value.trim()) { toast('El soporte de entrega es obligatorio.', 'bad'); pr.focus(); return; } moveUnits(g.sku, g.n, 'Recibido', g.ref, 'Entrega', {extra:{soporte: pr.value.trim()}, ref:g.ref}); toast('Entrega registrada con soporte.', 'ok'); commit(); }}, 'Entregado')); }),
      rep.length ? null : el('p', {class:'muted small'}, 'Nada en ruta.'));
  }
  if ($('#disp-routes')) { const r = (n) => state.units.filter((u) => u.status === 'En reparto' && (u.carrier || '').includes(n)).length;
    $('#disp-routes').replaceChildren(...[['Ruta 10:00 a. m.', '10:00', nowMin < 9 * 60 + 15 ? 'Corte 9:15 a. m. · abierta' : 'Salió'], ['Ruta 3:00 p. m.', '3:00', nowMin < 14 * 60 ? 'Corte 2:00 p. m. · abierta' : 'Salió'], ['Mensajería externa', 'Mensajería', 'Según solicitud']].map(([t, k, s]) => el('div', {class:'route'}, icon('truck', 20), el('span', {}, el('b', {}, t), el('small', {}, s)), el('b', {class:'num'}, String(r(k)))))); }
}

// ---------- Arranque ----------
function renderAllAdmin() {
  renderCounts(); renderDashboard(); renderInbox(); renderDetail(); renderQuotes(); renderTimes(); renderFollow(); renderIndicators(); renderCampaigns(); renderInventory(); renderReservations(); renderScanLog(); renderDispatch();
  $$('.sim-clock').forEach((n) => { n.textContent = `Lun 9 nov · ${hhmm(nowMin)}`; });
  $$('.open-state').forEach((n) => { n.textContent = isOpen() ? 'En horario de atención' : 'Fuera de horario'; n.dataset.open = isOpen() ? '1' : '0'; });
  if (SKIN.render) SKIN.render();
}
function bootAdmin() {
  load(); mountOverlays();
  App.render = renderAllAdmin;
  buildNav($('#nav'), SKIN.navOpts || {}); hydrateIcons();
  $$('.js-reset').forEach((b) => b.addEventListener('click', resetDemo));
  bindSimTime('#sim-time');
  $('#quotes-q') && $('#quotes-q').addEventListener('input', (e) => { UI.qSearch = e.target.value; renderQuotes(); });
  $('#inv-q') && $('#inv-q').addEventListener('input', (e) => { UI.invQ = e.target.value; renderInventory(); });
  $('#inv-low') && $('#inv-low').addEventListener('change', (e) => { UI.invLow = e.target.checked; renderInventory(); });
  $('#trace-q') && $('#trace-q').addEventListener('input', renderTrace);
  renderScanner(); bindScanner();
  router(ADMIN_NAV.flatMap((g) => g.items.map((i) => i[0])), (v) => { UI.page = v; setTitle(v); if (v === 'lector') setTimeout(() => $('#scan-in') && $('#scan-in').focus(), 30); if (SKIN.onRoute) SKIN.onRoute(v); });
  renderAllAdmin();
}

// ===== Staff session and role-based views =====
// Keeps only the views the user's role may open. Returns false if there are none.
function applyRole(me) {
  const allowed = new Set(Object.keys(VIEW_SECTION).filter((v) => me.permisos && me.permisos[VIEW_SECTION[v]]));
  for (const g of ADMIN_NAV) g.items = g.items.filter(([id]) => allowed.has(id));
  for (let i = ADMIN_NAV.length - 1; i >= 0; i--) if (!ADMIN_NAV[i].items.length) ADMIN_NAV.splice(i, 1);
  if (!allowed.size) return false;
  UI.allowed = allowed; UI.page = ADMIN_NAV[0].items[0][0];
  const logout = () => { CarsystemSession.logout(); location.href = '/'; };
  $('.rail .bottom').prepend(el('button', {type:'button', title:`${me.nombre} · ${me.rol} — Cerrar sesión`, 'aria-label':'Cerrar sesión', onclick:logout}, icon('lock', 18)));
  return true;
}
function staffLoginScreen(message) {
  const email = el('input', {type:'email', required:true, autocomplete:'username'}), pass = el('input', {type:'password', required:true, autocomplete:'current-password'}), err = el('div');
  const form = el('form', {class:'panel', style:'max-width:420px;margin:12vh auto;padding:28px;display:grid;gap:14px', onsubmit: async (e) => {
    e.preventDefault();
    try { await CarsystemSession.login(email.value.trim(), pass.value); location.reload(); }
    catch (ex) { err.replaceChildren(el('div', {class:'alert alert-bad'}, ex.status === 401 ? 'Correo o contraseña incorrectos.' : 'No se pudo conectar con el servidor.')); }
  }},
    el('h2', {}, 'Acceso interno'), el('p', {class:'muted'}, 'Ingrese con su usuario de Carsystem.'),
    message ? el('div', {class:'alert alert-bad'}, message) : null,
    el('label', {class:'f'}, 'Correo', email), el('label', {class:'f'}, 'Contraseña', pass), err,
    el('button', {class:'btn btn-primary', type:'submit'}, 'Ingresar'), el('a', {href:'/'}, '← Volver al portal comercial'));
  document.body.replaceChildren(form);
  email.focus();
}
CarsystemSession.me().then((me) => {
  if (!me) { staffLoginScreen(); return; }
  // Roles without operational views (admin) go to the data page.
  if (!applyRole(me)) { location.href = 'api.html'; return; }
  bootAdmin();
}).catch(() => staffLoginScreen('No se pudo conectar con el servidor.'));
// Atajos: "/" enfoca el lector; G luego B/R/I/D navega
(function () { let g = 0; document.addEventListener('keydown', (e) => { if (!UI.allowed) return; const tag = (document.activeElement || {}).tagName; if (['INPUT', 'SELECT', 'TEXTAREA'].includes(tag)) return;
  if (e.key === '/') { e.preventDefault(); if (!['resumen', 'lector'].includes(UI.page)) location.hash = '#resumen'; setTimeout(() => $('#scan-in').focus(), 30); return; }
  if (e.key.toLowerCase() === 'g') { g = Date.now(); return; }
  if (Date.now() - g < 900) { const map = {b:'bandeja', r:'resumen', i:'inventario', d:'despachos', t:'tiempos', c:'cotizaciones'}; const t = map[e.key.toLowerCase()]; if (t) location.hash = '#' + t; g = 0; } }); })();
