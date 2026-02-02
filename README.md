# Todo App Challenge - Fullstack

Aplicación de lista de tareas desarrollada con Angular 17 y Node.js + Express + Firebase Cloud Firestore.

##Tecnologías Utilizadas

###Frontend
- Angular 17 (Standalone Components)
- Angular Material 17
- RxJS
- TypeScript
- SCSS

###Backend
- Node.js + Express
- TypeScript
- Firebase Admin SDK (Cloud Firestore)
- Clean Architecture (Hexagonal)

##Estructura del Proyecto

```
todo-app-challenge/
frontend/          # Aplicación Angular
backend/           # API REST con Node.js
README.md
```

##Instalación

###Prerrequisitos

- Node.js v20.x o superior
- npm v10.x o superior
- Proyecto en Firebase con Firestore habilitado

###Backend

1. Entra a la carpeta backend: `cd backend`
2. Instala dependencias: `npm install`
3. Genera tu clave privada en Firebase (Settings > Service Accounts) y guárdala como `serviceAccountKey.json` en la raíz del backend.
4. Ejecuta en modo desarrollo: `npm run dev`

### Frontend

1. Entra a la carpeta frontend: `cd frontend`
2. Instala dependencias: `npm install`
3. Levanta el servidor: `ng serve`

##Despliegue

- **Frontend**: Firebase Hosting
- **Backend**: Railway / Render / Firebase Functions

##Licencia

MIT

##Autor

Desarrollado por Eduardo Guevara
