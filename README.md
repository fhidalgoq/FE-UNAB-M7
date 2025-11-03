# TecnoChile - Gestor de Productos

Prototipo SPA construido con Vue 3 + Vite para la tienda TecnoChile. La aplicacion utiliza Vue Router para la navegacion entre vistas y Pinia como capa centralizada de datos, permitiendo revisar metricas generales del inventario y buscar productos por nombre.

## Caracteristicas
- **Resumen general**: tarjetas con el total de productos unicos registrados y la suma de unidades en stock.
- **Listado con stock**: tabla filtrada que muestra codigo, nombre, stock y precio solo de productos disponibles.
- **Buscador**: vista dedicada para filtrar productos por nombre en tiempo real.
- **Estado centralizado**: Pinia almacena los productos, criterio de busqueda y getters para totales y filtros.
- **Estilos**: interfaz basada en Bootstrap 5 (cargado via CDN en `index.html`).

## Requisitos
- Node.js 18 o superior.
- npm (incluido en la instalacion de Node.js).

## Puesta en marcha
```bash
npm install      # instala dependencias
npm run dev      # arranca el servidor de desarrollo con hot-reload
npm run build    # genera la version optimizada en dist/
npm run preview  # sirve la build para verificarla en local
```

Con `npm run dev` activo, visita la URL mostrada en la terminal (por defecto http://localhost:5173).

## Estructura principal
```
.
|-- index.html            # Punto de entrada, incluye Bootstrap 5 por CDN
|-- src/
|   |-- main.js           # Configura Vue, Pinia y el router
|   |-- App.vue           # Layout base con barra de navegacion y RouterView
|   |-- router/
|   |   `-- index.js      # Definicion de rutas (Dashboard y Buscador)
|   |-- stores/
|   |   `-- products.js   # Estado centralizado, getters y acciones de productos
|   `-- views/
|       |-- Dashboard.vue       # Resumen principal y tabla de productos con stock
|       `-- SearchProducts.vue  # Buscador por nombre con resultados filtrados
`-- vite.config.js        # Configuracion de Vite (por defecto)
```

## Flujo sugerido
1. Ingresa a la ruta raiz `/` para ver el dashboard con metricas generales.
2. Desde el menu, accede a `Buscador` para filtrar productos por nombre.
3. Observa en la tabla como se actualizan los resultados conforme escribes.
