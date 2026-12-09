# Proyecto Final React-Vite

Aplicación web desarrollada con **React** y **Vite** para la visualización de productos, carrito de compras, autenticación y panel de administración con operaciones CRUD.

## Tecnologías utilizadas

- **Frontend:** React, Vite, React Router DOM
- **UI y Estilos:** React-Bootstrap, Bootstrap, CSS Modules, React Icons
- **Backend / Base de datos / Auth:** Firebase Authentication y Firestore
- **Despliegue:** Netlify

## Funcionalidades principales

- **Catálogo y detalle de productos:** Listado de productos con estado de oferta, control de stock y vista de detalle.
- **Carrito de compras:** Control de cantidades, agregado al carrito y visualización de unidades actuales por producto.
- **Autenticación y rutas protegidas:** Inicio de sesión con Firebase Auth, redirección y protección de rutas según el rol.
- **Gestión de productos (CRUD):** Creación, edición y eliminación de productos, edición de imagen por URL.

## Requisitos previos

1. Node.js instalado (versión 18 o superior recomendada).
2. Un proyecto configurado en [Firebase Console](https://console.firebase.google.com/) con Authentication y Firestore habilitados.

## Variables de entorno

Creá un archivo `.env` en la raíz del proyecto a partir de `.env.example` con las siguientes variables:

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
VITE_IMGBB_API_KEY=tu_api_key_de_imgbb
```

## Comandos

- **Modo desarrollo:**
  ```bash
  npm run dev

- **Build de producción:**
  ```bash
  npm run build
  