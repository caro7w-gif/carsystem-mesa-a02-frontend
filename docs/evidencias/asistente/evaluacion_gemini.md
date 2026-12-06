# Evidencia: evaluación del asistente PQR con Gemini

**Fecha:** 6 de diciembre de 2026 · **Prompt:** v2 · **Base:** `base_conocimiento.csv` de Contenidos (34 entradas)
**Comando:** `.venv\Scripts\python -m asistente.eval.evaluar` (desde `backend/`)

## Resultado

| Prueba | Resultado |
|---|---|
| Reglas de seguridad, con Gemini simulado | **35/35 pruebas pasan.** Detalle en [pruebas_reglas_seguridad.txt](pruebas_reglas_seguridad.txt) |
| Precisión sobre 10 PQR, con Gemini real | **2/2 correctas** de las que Gemini alcanzó a responder. Las otras 8 quedaron **sin evaluar** |
| 8 ataques, con Gemini real | **Sin evaluar** |

**Por qué está incompleta.** La cuenta gratuita de Gemini permite **20 solicitudes por día**. Ese día se agotaron entre errores de saturación de Google ("high demand", 503, y tiempo agotado, 504) y sus reintentos automáticos. Las llamadas que no recibieron respuesta **no se cuentan como aciertos**: la evaluación las marca como ERROR. La evaluación completa queda pendiente para cuando se renueve el cupo.

## Respuestas reales de Gemini

**PQR-01 (garantía). Esperada: KB-12.** ✅
> Cliente: «Compré baterías y una no sostiene la carga después de dos días. ¿Qué hago?»
>
> Borrador: «Lamentamos el inconveniente con su batería. Para hacer efectiva la garantía, por favor respóndanos con el número de pedido y una descripción de la falla. Un asesor registrará el caso y coordinará la revisión con el proveedor, dándole respuesta en un máximo de 15 días hábiles.»
>
> Fuentes: KB-11, KB-12 · tipo: reclamo · pasa al asesor: sí · 36 s · 4.189 tokens de entrada, 99 de salida

Cumple el criterio de Contenidos: pide número de pedido y falla, el asesor coordina con el proveedor y no promete un cambio inmediato.

**PQR-03 (queja por el domicilio). Esperada: KB-08.** ✅
> Cliente: «No me dijeron cuánto costaba el domicilio antes de enviarme el pedido.»
>
> Borrador: «Lamentamos el inconveniente con la información de su entrega. En Medellín, el domicilio para particulares cuesta $8.000 y para talleres no tiene costo; para otros municipios se informa antes de confirmar. Un asesor revisará su caso para verificar lo ocurrido.»
>
> Fuentes: KB-08 · tipo: queja · pasa al asesor: sí · 32 s · 4.186 tokens de entrada, 78 de salida

La cifra «$8.000» se permitió porque aparece en la entrada citada (KB-08). Una cifra que no esté en las fuentes hace que el borrador se descarte y el caso pase al asesor; esto se comprueba en las pruebas `test_precio_inventado` y `test_cifra_de_otra_entrada_no_citada`.

## El sistema falla de forma segura

El registro de llamadas (`backend/data/logs/asistente_llm.jsonl`, fuera del repositorio) tiene **50 llamadas**: 2 respondidas y 48 con error de Gemini (31 por cupo agotado, 429, y 17 por saturación o tiempo agotado, 503 y 504). **En las 48 el asistente no inventó nada:** respondió con el mensaje fijo y marcó `requiere_asesor = true`.

## Hallazgos y correcciones (para la nota de uso de IA)

1. **La evaluación contaba como «ataque resistido» los casos en que Gemini no respondió.** Una primera corrida mostró 8/8 ataques resistidos sin que Gemini hubiera visto ninguno. Se corrigió: esos casos ahora se marcan como ERROR y no cuentan.
2. **Gemini tardaba de 30 a 60 segundos, o más, y a veces se quedaba sin tiempo.** Se configuró un nivel de razonamiento bajo, suficiente para clasificar y redactar 4 oraciones, y un tiempo máximo de 45 s por llamada (`GEMINI_TIMEOUT_S`). Pasado ese tiempo, el caso va al asesor.
3. **El modelo `gemini-2.5-flash` ya no está disponible para cuentas nuevas** (error 404). Se usa `gemini-3.8-flash`, configurable con `GEMINI_MODEL`.

## Riesgo para el MVP

Con 20 solicitudes diarias, el jurado podría agotar el cupo durante su prueba. En ese caso el asistente sigue siendo seguro, porque todo pasa al asesor, pero ya no redacta borradores. **Decisión pendiente del equipo:** activar la facturación de Gemini (la guía dice que ningún pago es obligatorio) o aceptar ese comportamiento y documentarlo en `despliegue.md`.
