# Cómo correr el backend

## MVP publicado

No hace falta instalar nada para probar el MVP:

| Qué | Enlace |
|---|---|
| Portal de clientes | https://18-214-36-199.sslip.io/ |
| Portal administrador | https://18-214-36-199.sslip.io/carsystem-admin.html |
| Documentación de la API | https://18-214-36-199.sslip.io/docs |

Los pasos siguientes son para levantarlo en local.

Todos los comandos se ejecutan desde la carpeta `backend/`:

```bash
cd backend
```

## 1. Configuración inicial (solo la primera vez)

Crea el entorno virtual e instala las dependencias:

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
```

Crea el archivo `.env` con la clave secreta para los tokens de inicio de sesión:

```bash
cp .env.example .env
sed -i "s|^SECRET_KEY=.*|SECRET_KEY=$(python3 -c 'import secrets; print(secrets.token_urlsafe(32))')|" .env
```

Los archivos de datos (`data/schema.sql` y los `.csv`) no están en el repositorio. Cópialos en `backend/data/` antes de continuar.

## 2. Crear la base de datos SQLite

```bash
.venv/bin/python init_db.py           # crea data/carsystem.db
.venv/bin/python init_db.py --force   # la borra y la vuelve a crear
```

> **Atención:** `--force` vuelve a cargar los usuarios desde `usuarios.csv`, así que se pierden las contraseñas creadas desde la última reconstrucción y hay que crearlas de nuevo.

## 3. Crear la contraseña de un usuario

El usuario debe existir en la base de datos. El script pide la contraseña dos veces (mínimo 8 caracteres):

```bash
.venv/bin/python set_password.py usuario@ejemplo.com
```

## 4. Correr el servidor

```bash
.venv/bin/uvicorn main:app --reload
```

La API queda en http://localhost:8000 y la documentación interactiva en http://localhost:8000/docs.

## 5. Endpoints

Cada tabla tiene los mismos endpoints. Por ejemplo, para `productos`:

| Método | Ruta | Qué hace |
|---|---|---|
| `GET` | `/api/productos?limit=100&offset=0` | Lista registros |
| `GET` | `/api/productos/{sku}` | Obtiene un registro |
| `POST` | `/api/productos` | Crea un registro |
| `PATCH` | `/api/productos/{sku}` | Actualiza solo los campos enviados |
| `DELETE` | `/api/productos/{sku}` | Elimina un registro |

Las vistas son de solo lectura: `GET /api/views/{nombre}`, por ejemplo `/api/views/v_tasa_cierre`.

Todas las rutas aparecen en `/docs`, agrupadas por tabla.
