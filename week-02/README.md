# 📦 Gestor de Colección — Armonía Music Store

## 📋 Información

- **Nombre**: Brayan Alejandro Sanchez Pedroza
- **Fecha**: Marzo 2026
- **Dominio Asignado**: Tienda de Instrumentos Musicales
- **Entidad Principal**: Instrumento musical (inventario de la tienda)
- **Semana**: 02 — Operadores y Métodos Modernos de Arrays

## 🎯 Descripción

Aplicación web completa para gestionar el inventario de **Armonía Music Store**. Permite crear, editar, eliminar y filtrar instrumentos musicales, con persistencia en LocalStorage y estadísticas calculadas en tiempo real con métodos de array ES2023.

## 📚 Conceptos ES2023 Aplicados

- [x] **Spread operator** — Copiar arrays (`[...items]`) y objetos (`{...item, ...updates}`) de forma inmutable
- [x] **Rest parameters** — `createItem({ name, ...extraProps })` para propiedades variables
- [x] **Default parameters** — `filterByStatus(items, status = 'all')`, `getInitialFilters({} = {})`
- [x] **Array.map()** — Renderizar lista de instrumentos, actualizar elemento por ID
- [x] **Array.filter()** — Filtrar por estado, categoría, prioridad; eliminar elemento
- [x] **Array.reduce()** — Calcular estadísticas, agrupar por categoría
- [x] **Array.find()** — Localizar instrumento por ID
- [x] **Array.prototype.at()** — ES2022, acceso con índice al resultado de `applyFilters`
- [x] **Object.hasOwn()** — ES2022, verificar propiedades propias en configs
- [x] **Optional chaining (?.)** — Acceso seguro a propiedades anidadas
- [x] **Nullish coalescing (??)** — Valores por defecto seguros
- [x] **Computed property names** — `{ [activeKey]: ... }`, `{ [category]: ... }`
- [x] **Property shorthand** — `{ name, description, active }` en `createItem`
- [x] **Encadenamiento de métodos** — `applyFilters` encadena todos los filtros con `.map().at(0)`
- [x] **Inmutabilidad** — Nunca se muta el array directamente; siempre se retorna uno nuevo
- [x] **LocalStorage** — Persistencia automática en cada operación

## 🔧 Funciones Implementadas

| Función | Descripción |
|---|---|
| `loadItems()` | Carga desde LocalStorage o usa datos iniciales |
| `saveItems(items)` | Guarda en LocalStorage |
| `getInitialFilters()` | Estado inicial de filtros con default params |
| `createItem(data)` | Crea instrumento con spread + rest |
| `updateItem(items, id, updates)` | Actualiza con map + spread (inmutable) |
| `deleteItem(items, id)` | Elimina con filter (inmutable) |
| `toggleItemActive(items, id)` | Alterna estado con map + spread |
| `filterByStatus(items, status)` | Filtra por stock/agotado |
| `filterByCategory(items, cat)` | Filtra por categoría |
| `filterByPriority(items, prio)` | Filtra por demanda |
| `searchItems(items, query)` | Búsqueda en nombre, descripción y marca |
| `applyFilters(items, filters)` | Aplica todos los filtros encadenados |
| `getStats(items)` | Estadísticas completas con reduce |
| `getItemsByCategory(items)` | Agrupa por categoría con reduce |
| `renderItem(item)` | HTML de un instrumento con template literals |
| `renderItems(items)` | Renderiza la lista completa con map |
| `renderStats(stats)` | Renderiza estadísticas |

## 🚀 Cómo Ejecutar

1. Abrir la carpeta en VS Code
2. Click derecho en `index.html` → **Open with Live Server**

> También: `python -m http.server 8000` y abrir `http://localhost:8000`

## ✅ Funcionalidades

- [x] Crear instrumentos con formulario completo
- [x] Editar instrumentos existentes (carga datos en formulario)
- [x] Eliminar con confirmación
- [x] Marcar como En Stock / Agotado (toggle)
- [x] Filtro por estado (Todos / En Stock / Agotados)
- [x] Filtro por categoría (Cuerdas, Teclados, Percusión, Vientos, Accesorios)
- [x] Filtro por demanda (Alta / Media / Baja)
- [x] Búsqueda por nombre, descripción y marca
- [x] Estadísticas en tiempo real (total, valor inventario, precio promedio, por categoría...)
- [x] Persistencia automática con LocalStorage
- [x] Toggle tema claro / oscuro
- [x] Diseño responsive para móvil

## 📸 Screenshots

> Agregar capturas de pantalla en la carpeta screenshots.
> - `screenshots/dark-theme.png`
> - `screenshots/light-theme.png`

## 🎯 Autoevaluación

| Criterio | Peso | Estimado |
|---|---|---|
| Funcionalidad (CRUD + filtros + búsqueda) | 40 pts | 40 |
| Código ES2023 (spread, rest, array methods, inmutabilidad) | 30 pts | 30 |
| Persistencia (LocalStorage) + UI coherente | 30 pts | 30 |
| **Total** | **100 pts** | **100** |