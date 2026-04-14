# 🏗 Sistema Modular ES2023 — Armonía Music Store

## 📋 Información
- **Nombre**: Brayan Alejandro Sanchez
- **Fecha**: Marzo 2026
- **Dominio**: Tienda de Instrumentos Musicales
- **Semana**: 04 — Destructuring y Módulos ES2023

## 🗂 Estructura de Módulos

```
semana4/
├── index.html
├── styles.css
├── main.js                      ← punto de entrada (bootstrap)
├── config.js                    ← constantes: APP_CONFIG, CATEGORIES, DEMAND_LEVELS
├── models/
│   ├── index.js                 ← barrel: export { Instrument, Category }
│   ├── Instrument.js            ← default export: clase Instrument
│   └── Category.js              ← default export: clase Category + DEFAULT_CATEGORIES
├── services/
│   ├── index.js                 ← barrel: export * from storage + manager
│   ├── storage.js               ← named: saveInstruments, loadInstruments
│   └── manager.js               ← named: initManager, addInstrument, filterInstruments...
├── features/
│   ├── reports.js               ← LAZY LOAD: generateReport, renderReport
│   └── export.js                ← LAZY LOAD: exportToCSV, exportSummary
├── ui/
│   ├── index.js                 ← barrel: export * from render + events
│   ├── render.js                ← named: renderList, renderHeaderStats...
│   └── events.js                ← named: initForm, initFilters, initReportsButton...
└── utils/
    ├── index.js                 ← barrel: export * from formatters + validators
    ├── formatters.js            ← named: formatCurrency, formatDate, capitalize
    └── validators.js            ← named: validateInstrument, isNonEmpty
```

## 📚 Conceptos ES2023 Aplicados

### Destructuring — 25 pts
- [x] **En parámetros de funciones** — `addInstrument({ name, category, price, stock, ... })`
- [x] **En retornos/asignaciones** — `const { isValid, firstError } = validateInstrument(data)`
- [x] **En iteraciones de arrays** — `.map(({ id, name, price }) => ...)`, `.filter(({ isActive }) => ...)`
- [x] **Con valores por defecto** — `constructor({ stock = 0, demand = "medium", ... } = {})`
- [x] **Anidado** — `const { emoji, name: catName } = inst.categoryInfo`
- [x] **Con alias** — `const { name: catName }`, `const { label: demLabel }`
- [x] **En errores** — `catch ({ message })` en múltiples try/catch

### Módulos ES2023 — 40 pts
- [x] **Named exports** — todas las funciones en utils, services, ui
- [x] **Default exports** — clases `Instrument` y `Category`
- [x] **Barrel exports** — `models/index.js`, `services/index.js`, `utils/index.js`, `ui/index.js`
- [x] **Re-exports** — `export { default as Instrument } from './Instrument.js'`
- [x] **`export *`** — `export * from './formatters.js'`

### Dynamic Imports — 20 pts
- [x] **`features/reports.js`** — cargado al hacer clic en "📊 Reporte"
- [x] **`features/export.js`** — cargado al hacer clic en "⬇️ CSV" o "📋 Copiar"
- [x] **Manejo de errores** — `try/catch` en todos los dynamic imports
- [x] **`finally`** — limpia el loader en todos los casos

### Funcionalidad — 15 pts
- [x] CRUD completo de instrumentos
- [x] Filtros: búsqueda, categoría, estado, demanda
- [x] Persistencia en LocalStorage
- [x] Alerta visual de stock bajo

## 🚀 Cómo Ejecutar

> ⚠️ Los módulos ES2023 requieren un servidor local. **No abrir con doble clic.**

1. Abrir carpeta en VS Code
2. Click derecho en `index.html` → **Open with Live Server**

## 🎯 Autoevaluación

| Criterio | Peso | Estimado |
|---|---|---|
| Destructuring (params, retornos, iteraciones, defaults) | 25 pts | 25 |
| Módulos ES2023 (named, default, barrel, re-exports) | 40 pts | 40 |
| Dynamic imports con manejo de errores | 20 pts | 20 |
| Funcionalidad (CRUD + persistencia) | 15 pts | 15 |
| **Total** | **100 pts** | **100** |