# Whatsapp Web - TP Final de Frontend

Aplicación web de mensajería inspirada en WhatsApp Web, desarrollada con React como trabajo final del curso.

## Desafío elegido

Clon de WhatsApp Web: lista de chats a la izquierda, conversación a la derecha, buscador de chats y envío de mensajes.

## Funcionalidades

- Lista de contactos con el último mensaje de cada chat.
- Conversación por contacto en la ruta `/contact/:contact_id`.
- Envío de mensajes mediante un formulario.
- Buscador de chats que guarda el filtro en la URL (`?q=`).
- Diseño responsive de 320px a 2000px: en pantallas chicas se muestra una sola columna a la vez.
- Estilos accesibles: texto oscuro sobre fondos claros.

## Tecnologías y librerías

- React 19
- Vite
- react-router (rutas, rutas anidadas, parámetros de ruta y parámetros de búsqueda)
- Context API de React (`ContactContext` y `ContactDetailContext`)
- CSS puro

## Requisitos de la consigna

- Estados: `useState`.
- Contextos: lista de contactos y contacto seleccionado.
- Enrutamiento: `react-router` con más de 2 páginas.
- Parámetros de búsqueda: `useSearchParams` en el buscador.
- Formulario: envío de mensajes.
- Componentes: `Sidebar`, `ContactList`, `ChatLayout`, entre otros.

## Dificultades

- Configurar el entorno (Node.js, PATH y permisos de PowerShell en Windows).
- Entender cómo se combinan los dos contextos con las rutas anidadas y `Outlet`.
- Hacer que el filtro del buscador se mantenga al abrir un chat.
- Configurar el deploy en Vercel para que las rutas funcionen al recargar (`vercel.json`).

## Cómo correrlo

```bash
npm install
npm run dev
```

## Deploy

Aplicación desplegada en Vercel: (pegá acá tu link)

- Llamadas simuladas (pantalla de llamada con cronómetro, sin audio) y sección de ajustes.