# Pokeguía - Vue 3 + Vite

Aplicación de ejemplo con Vue 3 que integra autenticación con Firebase, enrutamiento con vue-router y consumo de la PokéAPI mediante axios para mostrar los datos de un pokémon buscado.

## Características
- Autenticación con correo y contraseña usando Firebase Authentication.
- Guard de rutas que impide acceder al Home sin sesión iniciada.
- Búsqueda reactiva contra la PokéAPI (`https://pokeapi.co/api/v2/pokemon/:nombre`).
- Vista de detalles con foto oficial, habilidades y primeros movimientos del pokémon en Bootstrap 5.
- Carga automática de Pikachu al entrar al Home usando el hook `created`.
- Comprobación manual de la conexión a Firebase desde la pantalla de login.

## Requisitos
- Node.js 18 o superior.
- Cuenta de Firebase con autenticación por correo y contraseña habilitada.

## Configuración de Firebase
1. Crea un proyecto en [Firebase console](https://console.firebase.google.com/).
2. Habilita **Authentication > Sign-in method > Email/Password**.
3. Registra una app web y copia la configuración.
4. Crea un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example` y rellena los valores:
   ```bash
   cp .env.example .env
   # Completa las claves de tu proyecto
   ```
5. Opcional: crea un usuario de prueba desde la consola de Firebase o directamente en la app con el botón **Crear nueva cuenta**.

## Puesta en marcha
```bash
npm install      # instala dependencias
npm run dev      # arranca el servidor de desarrollo con hot-reload
npm run build    # genera la versión optimizada en dist/
npm run preview  # sirve la build para verificarla en local
```

Con `npm run dev` activo, visita la URL mostrada en la terminal (por defecto http://localhost:5173).

## Estructura principal
```
.
|-- index.html           # Punto de entrada, inyecta Bootstrap 5 por CDN
|-- src/
|   |-- main.js          # Crea la app de Vue y engancha el router
|   |-- App.vue          # Renderiza el RouterView
|   |-- router/
|   |   `-- index.js     # Definición de rutas y guard de autenticación
|   |-- services/
|   |   `-- firebase.js  # Inicialización y helpers de Firebase
|   `-- views/
|       |-- Home.vue     # Vista protegida con búsqueda y detalles del pokémon
|       `-- Login.vue    # Formulario de acceso y registro
`-- vite.config.js       # Configuración de Vite por defecto
```

## Flujo de uso
1. Ingresa a `/login` y autentícate (o crea el usuario con el formulario).
2. Serás redirigido a `/home`, donde se cargará Pikachu automáticamente.
3. Busca otro pokémon para ver su imagen, habilidades y movimientos.
4. Usa el botón **Salir** para cerrar sesión y volver al login.
