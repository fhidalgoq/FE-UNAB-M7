# M7-AE5 — Entregables de Desarrollo con Vue.js y Nuxt.js

Este repositorio contiene los proyectos prácticos de los entregables **1B** y **2B** del módulo M7-AE5.

---

## 🧩 Entregable 1B — Librerías UI para Vue 3

### 📘 Descripción
El entregable 1B incluye **tres proyectos independientes** que implementan la misma interfaz base utilizando distintas librerías de componentes UI compatibles con **Vue 3**.

Cada proyecto contiene:
- Un **Navbar** principal.
- Una **grilla de tarjetas (Cards)** con imágenes locales.
- Un **botón** que abre un **modal o diálogo**.
- Proyecto listo para ejecutar con **Vite** y **npm**.

### 📂 Estructura
```
entregable-1B-ui-vue/
│
├── ui-bootstrapvue/   # Proyecto con BootstrapVue 3 (bootstrap-vue-3)
├── ui-vuetify/        # Proyecto con Vuetify 3 (Material Design)
└── ui-elementplus/    # Proyecto con Element Plus (Element UI para Vue 3)
```

### ⚙️ Instalación y ejecución
Ejecutar los siguientes comandos dentro de la carpeta del proyecto correspondiente:

```bash
npm install
npm run dev
```

### 📎 Dependencias principales
- **Vue 3**
- **Vite**
- **BootstrapVue 3** / **Vuetify 3** / **Element Plus** (según el proyecto)

---

## 🌐 Entregable 2B — SSR con Nuxt.js y CSR con Vue + Vite

### 📘 Descripción
El entregable 2B incluye dos proyectos que muestran el consumo de la API pública **PokeAPI** mediante diferentes enfoques de renderizado:

1. **SSR (Server-Side Rendering)** con **Nuxt 3**  
2. **CSR (Client-Side Rendering)** con **Vue 3 + Vite**

Ambos proyectos consultan la API `https://pokeapi.co/api/v2/pokemon` para mostrar una lista paginada de Pokémon y sus detalles.

### 📂 Estructura
```
entregable-2B-poke/
│
├── nuxt-ssr-poke/   # Proyecto con Nuxt 3, renderizado en el servidor (SSR)
└── vue-csr-poke/    # Proyecto con Vue 3 + Vite, renderizado en el cliente (CSR)
```

### ⚙️ Instalación y ejecución

#### Proyecto 1 — SSR con Nuxt 3
```bash
cd nuxt-ssr-poke
npm install
npm run dev
```
**Páginas principales:**
- `/` → Página estática inicial.
- `/pokemon` → Lista SSR de Pokémon con paginación.
- `/pokemon/[name]` → Detalle SSR individual de cada Pokémon.

#### Proyecto 2 — CSR con Vue + Vite
```bash
cd vue-csr-poke
npm install
npm run dev
```
**Características:**
- Renderizado completo en el navegador.
- Consumo de PokeAPI mediante `fetch()` en el hook `onMounted`.
- Navegación por páginas y carga dinámica de resultados.

---

## 🧾 Tecnologías utilizadas
- **Vue 3**
- **Vite**
- **BootstrapVue 3**
- **Vuetify 3**
- **Element Plus**
- **Nuxt 3**
- **PokeAPI**

---

📁 **Autor:** _Francisco Hidalgo_  
📅 **Año:** 2025
