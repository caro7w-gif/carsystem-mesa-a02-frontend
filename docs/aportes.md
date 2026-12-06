# Aportes del equipo · Mesa A-02

Reto: Bootcamp 2 Carsystem 360 · Nivel alto (MVP)
Repositorios: [carsystem-mesa-a02](https://github.com/daniposa/carsystem-mesa-a02) · [carsystem-mesa-a02-frontend](https://github.com/daniposa/carsystem-mesa-a02-frontend)

Esta tabla muestra quién hizo qué. Cada aporte se puede comprobar en los commits (columna *Evidencia*), en las ramas o en el MVP. Para ver los commits de cada persona:

```
git shortlog -sn --all
git log --all --author="<nombre o usuario>" --name-only
```

## Resumen por integrante

| Integrante | GitHub | Frente | Commits | Ramas |
|---|---|---|---|---|
| Daniela Posada Gil | daniposa | Integración, backend (API y base de datos) | 14 | `api/*`, `integracion/frontend_backend`, `marketing/docs_y_campanas` |
| Carolina White Restrepo | caro7w-gif | LLM/IA, marketing | 4 | `asistente/llm-pqr` |
| Brayan Aguirre Palacio | TH-Manager | Frontend | 5 | `frontend/v1.2-integration`, `frontend/v1.4-final`, `frontend/v1.5` |
| Santiago Sánchez | Santi0215 | Frontend | 0 | — |
| Carlos Enrique Gómez | caego | Nube y despliegue | 0 | — |
| Cristina Tamayo Ossa | crisitamayo77 | Marketing | 0 | — |

## Detalle de aportes

### Daniela Posada Gil · integración y backend

| Aporte | Componente de la guía | Evidencia |
|---|---|---|
| Servidor inicial de la API y `.gitignore` (datos y claves fuera del repositorio) | 7 · Seguridad y ejecución | `67de249`, `85130a5` |
| Inicio de sesión con contraseñas cifradas (hash), usuarios y `set_password.py` | 7 · Control 1 (autenticación con hash) | `6df18aa` · `backend/auth.py`, `backend/security.py`, `backend/users.py` |
| Base de datos SQLite: configuración, esquema y creación de la base | Base relacional | `17d2988`, `726364a` · `backend/db.py`, `backend/init_db.py`, `backend/config.py` |
| Endpoints CRUD, vistas y permisos por rol | 1–5 · Flujo; Control 2 (rol verificado en la API) | `f9989bb` · `backend/crud.py`, `backend/permissions.py` |
| Carga de los CSV del expediente y del esquema `schema.sql` | Datos y analítica | `73d8952` · `backend/data/*.csv`, `backend/data/schema.sql` |
| Integración del frontend con el backend (URL base, sesión, frontend v1.6, enlace al portal comercial) | Interfaz servida por la API | `a464c8c`, `8dda2da`, `5e8b9ef`, `1d3e8fc` |
| Instrucciones de arranque y creación de la clave secreta | Ejecución reproducible | `a337a81` · `docs/instrucciones.md` |
| Subida de los archivos de marketing: panel de campañas, base de conocimiento, cartera RFM y regla de precio por segmento | 8 · Frente de negocio | `73d8952`, `a44124f` · `docs/evidencias/panel-campanas-v2.xlsx`, `docs/evidencias/cartera-rfm-carsystem.xlsx`, `docs/evidencias/marketing.md` |

### Carolina White Restrepo · LLM/IA y marketing

| Aporte | Componente de la guía | Evidencia |
|---|---|---|
| Asistente de PQR con Gemini basado en la base de conocimiento, con reglas contra la manipulación | 4 · Bandeja del asesor; Contenidos (base de conocimiento) | `030484c` · `backend/asistente/` |
| Conjuntos de prueba: 10 PQR y ataques de manipulación (`pruebas_pqr.csv`, `ataques.csv`) | Reto de Contenidos: precisión sobre 10 PQR y tres ataques | `030484c` · `backend/asistente/data/` |
| Evaluación automática y pruebas unitarias del asistente | Uso responsable de la IA | `69123d4` · `backend/asistente/eval/evaluar.py`, `backend/asistente/tests/` |
| Manejo del límite de uso de Gemini, modelo `gemini-3.5-flash-lite` por defecto | Control 8 (clave de Gemini solo en la API) | `69123d4`, `a9ad0a6` · `backend/asistente/gemini.py`, `backend/.env.example` |
| Evidencia de la evaluación: precisión 9/10 PQR y 8/8 ataques resistidos | Reto de Contenidos | `a9ad0a6` · `docs/evidencias/asistente/` |
| Lista de integrantes | Entrega | `c704222` · `integrantes.txt` |

### Brayan Aguirre Palacio · frontend

| Aporte | Componente de la guía | Evidencia |
|---|---|---|
| Primera integración de la interfaz Carsystem (v1.2): catálogo, configuración y datos | 1 · Catálogo; 2 · Solicitud | `e689172`, `b40f024` · `backend/frontend/index.html`, `backend/frontend/src/` |
| Versión v1.4: portal comercial y panel de administración, estilos y logo | 4 · Bandeja del asesor; 6 · Tablero | `2386599`, `e636703` · `carsystem-comercial.html`, `carsystem-admin.html` |
| Versión v1.5: conexión de la interfaz con la API | Interfaz servida por la API | `b47e053` · `backend/frontend/src/api.js` |

### Santiago Sánchez · frontend

| Aporte | Componente de la guía | Evidencia |
|---|---|---|
| _Por completar_ | | _Commit, rama o pantalla del MVP_ |

### Carlos Enrique Gómez · nube y despliegue

| Aporte | Componente de la guía | Evidencia |
|---|---|---|
| _Por completar (p. ej. despliegue y `docs/despliegue.md`)_ | 7 · Seguridad y nube | _Commit, rama o URL del despliegue_ |

### Cristina Tamayo Ossa · marketing

| Aporte | Componente de la guía | Evidencia |
|---|---|---|
| _Por completar (p. ej. campañas, ROAS, piezas de Canva, A/B del recordatorio)_ | 8 · Frente de negocio | _Archivo en `docs/`, enlace de Canva en `docs/negocio.md` o commit_ |

## Notas

- Algunos archivos se subieron desde la cuenta de otra persona. Por ejemplo, Daniela subió los archivos de marketing en `73d8952` y `a44124f`. Si el trabajo fue de otra persona, se indica en su tabla y se menciona en el mensaje del commit (`Co-authored-by:`).
- El uso de IA en el código y los textos se declara en la nota de IA del repositorio.
