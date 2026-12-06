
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
