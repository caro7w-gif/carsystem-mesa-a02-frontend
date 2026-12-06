# Carsystem V1.4 — Diseños aprobados

## Versión publicada

La API sirve el frontend y está publicada con HTTPS:
- Portal de clientes: https://18-214-36-199.sslip.io/
- Portal administrador: https://18-214-36-199.sslip.io/carsystem-admin.html
- Documentación de la API: https://18-214-36-199.sslip.io/docs

Las secciones siguientes describen la versión de diseño v1.4, que funcionaba sin backend.

Entrega consolidada de diseño aprobado. Base HTML/CSS/JS de los dos diseños seleccionados. No se modificó la estética ni la lógica de negocio: se extrajeron CSS y JS a archivos independientes y se agregó una entrada index.html al portal comercial. Los dos portales usan la misma clave localStorage `carsystem-demo-v2`.

## Ejecutar en VS Code
1. Descomprimir el ZIP y abrir la carpeta carsystem-v1.4.
2. Detener cualquier Live Server anterior.
3. Abrir index.html con Live Server.
4. Abrir carsystem-admin.html#resumen en otra pestaña del mismo navegador y puerto.

## Prueba de integración manual
- En comercial, pulsar Pedir cotización, ingresar un nombre ficticio (Prueba integración), vehículo Mazda 2 2020, referencia FR-101, cantidad 1 y aceptar la simulación. Enviar.
- En administrativo, abrir #bandeja y buscar la solicitud. Revisar origen, estado y tiempo. Si no aparece, recargar la pestaña y comprobar que ambos portales tienen exactamente el mismo host y puerto.
- Continuar con cotización, reserva, cierre, despacho y entrega; comprobar inventario e indicadores.
- Reiniciar demo elimina los datos de prueba compartidos; usar solo cuando se quiera comenzar nuevamente.

## Acceso demo
Taller: taller@example.invalid / demo1234 / 482193.
Particular: cliente@example.invalid / demo1234 / 482193.
Administración: acceso directo sin autenticación real.

## Alcance y seguridad
Solo datos ficticios. No hay backend, pagos reales ni permisos reales. WhatsApp está pendiente de número oficial. Las fuentes Google Fonts necesitan conexión. No publicar como aplicación comercial operativa. localStorage no comparte datos entre dispositivos, perfiles u orígenes diferentes. La lógica existente no garantiza consistencia ante escrituras simultáneas.

## Validación
`node --check src/admin.js` y `node --check src/comercial.js`: correctos. El entorno bloqueó el acceso de Chromium a localhost (ERR_BLOCKED_BY_ADMINISTRATOR), por lo que las pruebas de navegador quedan pendientes. No se migró a React/TypeScript todavía.

## Próximos pasos
Validar flujo completo; extraer lógica común; definir modelo relacional y API; conectar Supabase con RLS y autenticación por roles; migrar interfaces progresivamente sin alterar diseño aprobado. Confirmar catálogo, políticas comerciales y número oficial antes de producción.
