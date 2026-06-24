# API REST - Desarrollo Web Back-end

API construida con **Node.js**, **Express**, **Sequelize**, **PostgreSQL** y autenticación con **JWT**.

## Modelos (tablas)

1. **User** — usuarios del sistema (con rol `admin` o `user`).
2. **Product** — productos de una tienda.
3. **Order** — órdenes que relacionan un usuario con un producto.

Relaciones: un usuario tiene muchas órdenes; un producto tiene muchas órdenes.

## Requisitos

- Node.js 18+
- PostgreSQL instalado y corriendo

## Instalación

```bash
git clone <url-del-repo>
cd web-api
npm install
cp .env.example .env   # edita las credenciales de tu base de datos
```

Crea la base de datos en PostgreSQL:

```sql
CREATE DATABASE web_api_db;
```

## Ejecución

```bash
npm run seed    # (opcional) crea las tablas e inserta datos de prueba
npm start       # inicia el servidor en http://localhost:3000
```

Usuarios de prueba (tras correr el seed):

| Email          | Contraseña | Rol   |
|----------------|------------|-------|
| admin@demo.com | admin123   | admin |
| user@demo.com  | user123    | user  |

## Endpoints

### Autenticación (públicos)
| Método | Ruta                | Descripción          |
|--------|---------------------|----------------------|
| POST   | /api/auth/register  | Registrar usuario    |
| POST   | /api/auth/login     | Iniciar sesión (JWT) |

### Usuarios (requieren token)
| Método | Ruta            | Permiso |
|--------|-----------------|---------|
| GET    | /api/users      | token   |
| GET    | /api/users/:id  | token   |
| POST   | /api/users      | admin   |
| PUT    | /api/users/:id  | token   |
| DELETE | /api/users/:id  | admin   |

### Productos (requieren token)
| Método | Ruta               | Permiso |
|--------|--------------------|---------|
| GET    | /api/products      | token   |
| GET    | /api/products/:id  | token   |
| POST   | /api/products      | admin   |
| PUT    | /api/products/:id  | admin   |
| DELETE | /api/products/:id  | admin   |

### Órdenes (requieren token)
| Método | Ruta             | Permiso |
|--------|------------------|---------|
| GET    | /api/orders      | token   |
| GET    | /api/orders/:id  | token   |
| POST   | /api/orders      | token   |
| PUT    | /api/orders/:id  | token   |
| DELETE | /api/orders/:id  | token   |

## Cómo usar el token

1. Haz `POST /api/auth/login` con `{ "email": "...", "password": "..." }`.
2. Copia el `token` de la respuesta.
3. En las demás peticiones agrega el header:

```
Authorization: Bearer <token>
```

## Ejemplos con cURL

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@demo.com","password":"admin123"}'

# Listar productos (con token)
curl http://localhost:3000/api/products \
  -H "Authorization: Bearer TU_TOKEN"

# Crear una orden
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN" \
  -d '{"productId":1,"quantity":2}'
```

## Tecnologías

- Node.js + Express
- Sequelize (ORM)
- PostgreSQL
- JWT (jsonwebtoken)
- bcryptjs (hash de contraseñas)
