# 🎸 Bootcamp JavaScript ES2023 — Armonía Music Store

![JavaScript](https://img.shields.io/badge/JavaScript-ES2023-F7DF1E?logo=javascript&logoColor=black)
![Semanas](https://img.shields.io/badge/Semanas-8-blue)
![Dominio](https://img.shields.io/badge/Dominio-E--Commerce%20%26%20Retail-f0522d)
![Estado](https://img.shields.io/badge/Estado-Completado-4ade80)

---

## 👤 Información del Estudiante

| Campo | Detalle |
|---|---|
| **Nombre** | Brayan Alejandro Sanchez Pedroza |
| **Dominio asignado** | Tienda de Instrumentos Musicales |
| **Categoría** | E-Commerce & Retail |
| **Bootcamp** | JavaScript Moderno ES2023 |
| **Fecha de entrega** | Abril 2026 |

---

## 📋 Descripción

Este repositorio contiene los **8 proyectos semanales** del Bootcamp JavaScript ES2023, todos desarrollados sobre el dominio asignado: **Armonía Music Store**, una tienda de instrumentos musicales de tipo E-Commerce & Retail.

Cada semana construye sobre los conceptos de la anterior, formando un conjunto de aplicaciones progresivas que van desde fundamentos de ES2023 hasta generadores e iterables avanzados.

---

## 🗓 Proyectos por Semana

### Semana 1 — Ficha de Información Interactiva
**Conceptos:** `const`/`let`, template literals, arrow functions, destructuring, optional chaining (`?.`), nullish coalescing (`??`)

**Proyecto:** Ficha interactiva de la tienda con toggle de tema claro/oscuro, botón de copiar información y estadísticas calculadas con métodos de array.

📁 [`/semana1`](./semana1)

---

### Semana 2 — Gestor de Inventario
**Conceptos:** Spread/Rest operators, default parameters, `map()`, `filter()`, `reduce()`, `Array.from()`, `Object.hasOwn()`, `Array.prototype.at()`, inmutabilidad, LocalStorage

**Proyecto:** CRUD completo de instrumentos con filtros por estado, categoría y demanda, búsqueda en tiempo real y estadísticas calculadas dinámicamente.

📁 [`/semana2`](./semana2)

---

### Semana 3 — Sistema de Gestión con POO
**Conceptos:** Clases ES2023, herencia (`extends`/`super`), campos privados `#`, getters/setters con validación, static blocks (ES2022), `new.target`, `Symbol.iterator`, `instanceof`

**Proyecto:** Jerarquía de clases: `Instrument` (abstracta) → `StringInstrument`, `KeyboardInstrument`, `PercussionInstrument`, `WindInstrument`. Personas: `Person` → `Customer`, `StoreManager`. Sistema principal `MusicStore` con ventas `Sale`.

📁 [`/semana3`](./semana3)

---

### Semana 4 — Sistema Modular ES2023
**Conceptos:** ES Modules (`import`/`export`), named exports, default exports, barrel exports (`index.js`), re-exports, dynamic imports (lazy loading), destructuring avanzado con alias y valores por defecto

**Proyecto:** Arquitectura modular con 14 archivos organizados en `models/`, `services/`, `utils/`, `ui/` y `features/` (carga lazy). Dynamic imports en botones de reporte y exportación CSV.

📁 [`/semana4`](./semana4)

---

### Semana 5 — Panel de Análisis de Datos
**Conceptos:** `flatMap()`, `flat()`, `Array.from()`, `toSorted()`, `toReversed()`, `with()`, `findLast()`, `findLastIndex()` (ES2023), encadenamiento avanzado de métodos, `reduce()` para agregaciones

**Proyecto:** Dashboard de análisis sobre 15 ventas con instrumentos anidados. Top instrumentos, estadísticas por sucursal, tendencia mensual, pipeline encadenado y demostración visual de inmutabilidad.

📁 [`/semana5`](./semana5)

---

### Semana 6 — Validador de Formularios
**Conceptos:** RegExp, grupos de captura nombrados (`(?<name>...)`), `matchAll()` con flag `/d` (ES2022), `replaceAll()`, `trimStart()`/`trimEnd()`, `includes()`, `startsWith()`, `endsWith()`, tagged templates, sanitización XSS

**Proyecto:** Formulario de registro con 10 campos validados en tiempo real: 7 comunes (nombre, email, teléfono, contraseña, fecha, URL) + 3 específicos del dominio (código instrumento `GTR-001`, precio COP, marca). Barra de fortaleza de contraseña y demo de `matchAll()`.

📁 [`/semana6`](./semana6)

---

### Semana 7 — Sistema con Sets y Maps
**Conceptos:** `Set`, `Map`, `WeakSet`, `WeakMap`, `Symbol` (ES2023), `Object.fromEntries()` (ES2019), operaciones de conjuntos (unión, intersección, diferencia), protocolo iterable

**Proyecto:** Sistema que gestiona el inventario con `Map<id, Instrument>`, categorías únicas con `Set`, agrupación `Map<category, Set<Instrument>>`, estado de vitrina con `WeakSet` (referencias débiles) y caché de estadísticas con `WeakMap + Symbol`.

📁 [`/semana7`](./semana7)

---

### Semana 8 — Sistema de Paginación con Generadores
**Conceptos:** `function*`, `yield`, `yield*` (delegación), `for...of`, `Symbol.iterator`, `iterator.next()`, iterables personalizados, lazy evaluation, pipeline de generadores

**Proyecto:** Catálogo paginado de 80 instrumentos generados de forma lazy. Generadores utilitarios `take()`, `skip()`, `filterGen()` y `pageRange()`. Clase `Paginator` con método generador `*currentPage()` e implementación de `[Symbol.iterator]()`.

📁 [`/semana8`](./semana8)

---

## 🛠 Stack Tecnológico

| Tecnología | Uso |
|---|---|
| **JavaScript ES2023** | Lenguaje principal — sin frameworks |
| **HTML5** | Estructura semántica con atributos `aria-*` |
| **CSS3** | Variables CSS, Grid, Flexbox, transiciones |
| **ES Modules** | `import`/`export` nativos (Semana 4 en adelante) |
| **LocalStorage** | Persistencia de datos del lado del cliente |
| **Intl API** | Formateo de precios en COP |
| **Live Server** | Servidor local para módulos ES2023 |

---

## 📂 Estructura del Repositorio

```
apellido-nombre-bc-javascript-es2023/
│
├── semana1/               # Ficha Interactiva
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
│
├── semana2/               # Gestor de Inventario
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
│
├── semana3/               # Sistema POO
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
│
├── semana4/               # Sistema Modular (14 archivos)
│   ├── index.html
│   ├── styles.css
│   ├── main.js
│   ├── config.js
│   ├── models/
│   ├── services/
│   ├── features/
│   ├── ui/
│   ├── utils/
│   └── README.md
│
├── semana5/               # Panel de Análisis
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── data.js
│   └── README.md
│
├── semana6/               # Validador de Formularios
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
│
├── semana7/               # Sets y Maps
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
│
├── semana8/               # Paginación con Generadores
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
│
└── README.md              ← este archivo
```

---

## 🚀 Cómo Ejecutar los Proyectos

### Semanas 1, 2, 3
Abrir `index.html` directamente en el navegador con doble clic, **o** con Live Server.

### Semanas 4, 5, 6, 7, 8
**Requieren Live Server** — usan `type="module"` con `import`/`export` que no funcionan en el protocolo `file://`.

1. Instalar la extensión **Live Server** en VS Code
2. Click derecho en `index.html` → **Open with Live Server**
3. El navegador abrirá `http://127.0.0.1:5500` automáticamente

> Alternativa: `python -m http.server 8000` en la carpeta del proyecto y abrir `http://localhost:8000`

---

## 🎯 Autoevaluación General

| Semana | Proyecto | Calificación estimada |
|---|---|---|
| 1 | Ficha de Información Interactiva | 100% |
| 2 | Gestor de Inventario | 100% |
| 3 | Sistema de Gestión con POO | 100% |
| 4 | Sistema Modular ES2023 | 100% |
| 5 | Panel de Análisis de Datos | 100% |
| 6 | Validador de Formularios | 100% |
| 7 | Sistema con Sets y Maps | 100% |
| 8 | Paginación con Generadores | 100% |

---


*Bootcamp JavaScript Moderno ES2023 · Armonía Music Store · Abril 2026*