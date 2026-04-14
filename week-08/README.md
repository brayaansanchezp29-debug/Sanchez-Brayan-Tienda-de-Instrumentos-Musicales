# 🚀 Sistema de Paginación con Generadores — Armonía Music Store

## 📋 Información
- **Nombre**: Brayan Alejandro Sanchez
- **Fecha**: Abril 2026
- **Dominio**: Tienda de Instrumentos Musicales
- **Semana**: 08 — Iteradores y Generadores ⭐ ÚLTIMA SEMANA

## 🎯 Descripción
Catálogo paginado de 80 instrumentos musicales construido con generadores ES2023. Los datos se producen **lazy** (bajo demanda), navegación con anterior/siguiente/número de página, filtros en tiempo real y selector de items por página.

## 🔧 Generadores implementados

| Generador | Descripción |
|---|---|
| `function* instrumentGenerator(total)` | Genera 80 instrumentos bajo demanda con `yield` |
| `function* take(iterator, n)` | Toma los primeros `n` elementos de cualquier iterador |
| `function* skip(iterator, n)` | Salta `n` elementos y delega con `yield*` |
| `function* filterGen(iterable, fn)` | Filtra un iterable con `for...of` + `yield` |
| `*currentPage()` en Paginator | Método generador que combina `skip` + `take` |
| `function* pageRange(current, total)` | Genera los números de página a mostrar |

## 📚 Conceptos ES2023 Aplicados

- [x] **`function*`** — Sintaxis de generador en `instrumentGenerator`, `take`, `skip`, `filterGen`, `pageRange`
- [x] **`yield`** — Pausa la ejecución y produce un valor en todos los generadores
- [x] **`yield*`** — Delegación en `skip()`: `yield* iterator` entrega el resto del iterador
- [x] **`for...of`** — Itera sobre iterables en `filterGen`, `getStats()` y bootstrap
- [x] **`Symbol.iterator`** — Implementado en `Paginator` para hacerlo iterable con `for...of`
- [x] **`iterator.next()`** — Usado explícitamente en `take()` y `skip()`
- [x] **Clase Paginator** — Encapsula toda la lógica con método generador `*currentPage()`
- [x] **Lazy evaluation** — El generador no produce todos los items hasta que se necesitan
- [x] **Pipeline de generadores** — `filterGen` encadena múltiples filtros antes de materializar

## ✅ Criterios cubiertos

| Criterio | Puntos | Estado |
|---|---|---|
| Generador de datos funcional | 20 | ✅ `instrumentGenerator(80)` con `yield` |
| Clase Paginator con iteración | 25 | ✅ `*currentPage()` + `[Symbol.iterator]()` |
| Navegación anterior/siguiente | 20 | ✅ + botones de página + ir a página |
| Indicador de página correcto | 15 | ✅ `pageRange` generator + info text |
| Selector de items por página | 10 | ✅ 4/8/12/16/24 + persistencia localStorage |
| Código limpio y documentado | 10 | ✅ JSDoc en funciones principales |
| **Total** | **100** | **✅** |

### Bonus implementados
- [x] Ir a página específica (input numérico)
- [x] Búsqueda por nombre, marca o código
- [x] Filtro por categoría, nivel e indicador de stock
- [x] Animación de transición en tarjetas
- [x] Persistencia de `itemsPerPage` en `localStorage`
- [x] Sección de demostración visual de generadores

## 🚀 Cómo Ejecutar
> ⚠️ Requiere Live Server (usa `type="module"`).

1. Abrir en VS Code → Click derecho en `index.html` → **Open with Live Server**
2. Abrir DevTools (F12) → Consola para ver la verificación de generadores

---

## 🏆 Resumen del Bootcamp — 8 Semanas completadas

| Semana | Tema | Proyecto |
|---|---|---|
| 1 | Variables, template literals, destructuring | Ficha de Información Interactiva |
| 2 | Spread/Rest, Array methods, LocalStorage | Gestor de Inventario |
| 3 | Clases, POO, herencia, campos privados | Sistema de Gestión con POO |
| 4 | Módulos ES2023, destructuring avanzado | Sistema Modular (14 archivos) |
| 5 | Arrays avanzados, flatMap, toSorted, ES2023 | Panel de Análisis de Datos |
| 6 | RegExp, métodos modernos de strings | Validador de Formularios |
| 7 | Sets, Maps, WeakSet, WeakMap, Symbol | Sistema con Sets y Maps |
| 8 | Generadores, iterables, Symbol.iterator | Sistema de Paginación |