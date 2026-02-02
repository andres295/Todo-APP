# Backend - Todo App API

API RESTful para la aplicación de lista de tareas, desarrollada con Node.js, Express, TypeScript y MongoDB.

##Arquitectura

Este proyecto implementa **Clean Architecture (Arquitectura Hexagonal)** con las siguientes capas:

```
src/
domain/              # Capa de dominio (entidades, interfaces)
application/         # Casos de uso y DTOs
infrastructure/      # Implementaciones concretas (DB, HTTP)
shared/             # Utilidades compartidas
```

##Tecnologías

- **Node.js** + **Express** - Framework web
- **TypeScript** - Tipado estático
- **MongoDB** + **Mongoose** - Base de datos
- **class-validator** - Validaciones
- **Helmet** - Seguridad HTTP
- **CORS** - Control de acceso
- **express-rate-limit** - Limitación de peticiones

##Instalación

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copia el archivo `.env.example` a `.env`:

```bash
cp .env.example .env
```

Edita el archivo `.env` y configura:

```env
NODE_ENV=development
PORT=3000
# Firebase utiliza el archivo serviceAccountKey.json para la conexión
ALLOWED_ORIGINS=http://localhost:4200
```

### 3. Ejecutar en modo desarrollo

```bash
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

##Endpoints de la API

### Usuarios

#### POST /api/users
Crear o validar usuario por email

**Request:**
```json
{
  "email": "usuario@example.com"
}
```

**Response (200/201):**
```json
{
  "exists": true,
  "user": {
    "id": "...",
    "email": "usuario@example.com",
    "createdAt": "2026-02-01T10:00:00Z"
  }
}
```

---

### Tareas

#### GET /api/tasks?userId={userId}
Obtener todas las tareas de un usuario

**Response (200):**
```json
{
  "tasks": [
    {
      "id": "...",
      "userId": "...",
      "title": "Mi tarea",
      "description": "Descripción",
      "completed": false,
      "createdAt": "2026-02-01T10:00:00Z",
      "updatedAt": "2026-02-01T10:00:00Z"
    }
  ]
}
```

#### POST /api/tasks
Crear nueva tarea

**Request:**
```json
{
  "userId": "...",
  "title": "Nueva tarea",
  "description": "Descripción de la tarea"
}
```

**Response (201):**
```json
{
  "task": {
    "id": "...",
    "userId": "...",
    "title": "Nueva tarea",
    "description": "Descripción de la tarea",
    "completed": false,
    "createdAt": "2026-02-01T10:00:00Z",
    "updatedAt": "2026-02-01T10:00:00Z"
  }
}
```

#### PUT /api/tasks/:id
Actualizar tarea

**Request:**
```json
{
  "title": "Título actualizado",
  "description": "Nueva descripción",
  "completed": true
}
```

**Response (200):**
```json
{
  "task": { ... }
}
```

#### DELETE /api/tasks/:id
Eliminar tarea

**Response (200):**
```json
{
  "message": "Tarea eliminada exitosamente",
  "deletedId": "..."
}
```

##Pruebas

```bash
# Ejecutar pruebas
npm test

# Ejecutar con cobertura
npm run test:coverage
```

##Producción

```bash
# Compilar TypeScript
npm run build

# Ejecutar en producción
npm start
```

##Principios Aplicados

- **SOLID**: Todos los principios aplicados en la arquitectura
- **Clean Architecture**: Separación de capas y dependencias
- **Dependency Injection**: Inyección de dependencias en controladores
- **Repository Pattern**: Abstracción de acceso a datos
- **Factory Pattern**: Creación de validadores
- **Singleton Pattern**: Conexión única a base de datos

##Licencia

MIT
