# Te lo Vendo - Header y pruebas unitarias

Este prototipo simula parte del proceso de modernizacion del emprendimiento Te lo Vendo. Se implementa un componente `Header` que recibe un titulo y un color como propiedades, junto con pruebas unitarias escritas con **Vitest** y **Vue Test Utils** para validar su correcto funcionamiento.

## Objetivos del proyecto
- Modelar un encabezado reutilizable capaz de recibir el titulo del sitio y un color corporativo mediante props.
- Validar con pruebas automatizadas que el componente reciba el titulo requerido.
- Validar con pruebas automatizadas que el componente reciba simultaneamente el titulo y el color.
- Ejecutar los tests con la herramienta recomendada para proyectos Vite: **Vitest**.

## Requisitos
- Node.js 18 o superior.
- npm (incluido al instalar Node.js).

## Scripts disponibles
```bash
npm install    # instala dependencias
npm run dev    # levanta el servidor de desarrollo (http://localhost:5173)
npm run build  # construye la version de produccion
npm run test   # ejecuta la suite de pruebas con Vitest
```

## Estructura relevante
```
.
|-- src/
|   |-- App.vue                        # Usa el componente Header y describe el escenario
|   |-- components/
|   |   |-- Header.vue                 # Implementacion del componente con props titulo/color
|   |   `-- __tests__/header.spec.js   # Pruebas unitarias con Vitest + Vue Test Utils
|   `-- main.js                        # Punto de arranque de la app
|-- vite.config.js                     # Configuracion de Vite y del entorno de pruebas
```

## Ejecutar las pruebas
1. Instala las dependencias con `npm install`.
2. Corre `npm run test`.
3. Revisa la salida de Vitest para confirmar que los casos como props de titulo y color se validan correctamente.

Con esto, Te lo Vendo puede garantizar que su encabezado mantiene el contrato esperado a medida que el proyecto evoluciona.
