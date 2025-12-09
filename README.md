# PROYECTOFINAL REST API (Express + Firestore + JWT)

## Setup

1. Copiar los ficheros.
2. Ejecutar `npm install`.
3. Completar el  archivo `.env` con las variables.
- Para las credenciales de Firebase, generar un Service Account JSON desde la consola de Firebase -> Configuración del proyecto -> Cuentas de servicio -> Generar nueva clave privada. Extrae `project_id`, `client_email` y `private_key`.
4. `npm run start`


## Endpoints


- `POST /auth/login` -> body: `{ "username": "admin", "password": "admin123" }` devuelve `Bearer <token>`.
- `GET /api/products` -> obtiene todos los productos (Authorization: Bearer <token>)
- `GET /api/products/:id` -> obtiene producto por id
- `POST /api/products/create` -> crea producto (body minimo `{ name, price }`)
- `DELETE /api/products/:id` -> elimina producto
