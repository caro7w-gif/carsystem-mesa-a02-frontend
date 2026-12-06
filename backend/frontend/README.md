# Carsystem · Frontend V1.2 — propuesta visual provisional

Demo estática de transición hacia React + TypeScript + Vite y Supabase/PostgreSQL (propuestos, no instalados). No es producción.

## Cambios V1.2
- Portal público con navegación clara, buscador por sistema y catálogo antes de la asesoría.
- Área interna con menú lateral, encabezados por módulo y adaptación móvil.
- Estilos adicionales en `src/premium.css`; conserva HTML, CSS y JavaScript nativos.
- Referencias visuales compartidas no accesibles como imágenes en el entorno: diseño provisional basado en paleta y estilo acordados.
- Validación estática de sintaxis JS, rutas, IDs y archivos locales. Prueba en navegador bloqueada por el entorno; pendiente revisión manual.

## Inicio rápido
`python -m http.server 8000` en esta carpeta; abrir http://localhost:8000. Puede publicarse en GitHub Pages o Vercel como sitio estático, previa revisión de datos del expediente.

## Áreas
- Comercial: `#inicio`, `#talleres`, `#particulares`, `#faq`.
- Interna: `#gerencia`, `#bandeja`, `#inventario`. Acceso demo desde el pie de página. Mismo documento para conservar el flujo en memoria; no es una barrera de seguridad.
- Usuario demo: `taller@example.invalid` o `cliente@example.invalid`, código `482193`. No hay autenticación real.
- Campañas: `?campaign=WA-TALLER-DIFUSION`, `?campaign=IG-PART-FRENOS`, `?campaign=GG-TODOS-PERFIL`.
- WhatsApp: editar `src/config.js` con el número confirmado, sin + ni espacios. Sin API.
- Catálogo, inventario, pedidos, pagos y solicitudes son simulados. Se reinician al recargar. No introducir datos reales.

## Próximos pasos
1. Migrar componentes a React/TypeScript sin perder el flujo existente.
2. Crear esquema PostgreSQL: perfiles, clientes, vehículos, productos, compatibilidades, solicitudes, cotizaciones, pedidos, movimientos de inventario, campañas y eventos.
3. Activar autenticación y políticas RLS por rol (cliente, asesor, bodega, gerencia). Reservas y movimientos transaccionales del lado servidor.
4. Confirmar catálogo PRD-01, stock INV-01, políticas, horarios, logo oficial, pagos y número WhatsApp. Antes de publicar revisar que todos los datos restantes sean aptos para uso público; los nombres de ejemplo se sustituyeron, pero los datos comerciales provienen del prototipo.
5. Integrar API, ejecutar pruebas y desplegar.
