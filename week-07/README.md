# 🎯 Sistema de Gestión con Sets y Maps — Armonía Music Store

## 📋 Información
- **Nombre**: Brayan Alejandro Sanchez Pedroza
- **Fecha**: abril 2026
- **Dominio**: Tienda de Instrumentos Musicales
- **Semana**: 07 — Sets y Mapas

## 🗂 Mapeo de estructuras al dominio

| Estructura | Uso en el dominio |
|---|---|
| `Map<string, Instrument>` | Inventario principal — ID del instrumento → objeto |
| `Map<string, Set<Instrument>>` | Instrumentos agrupados por categoría |
| `Map<string, Operation>` | Historial de operaciones del sistema |
| `Set<string>` | Categorías únicas activas |
| `Set<string>` | Marcas únicas del catálogo |
| `Set<string>` | Tags por instrumento |
| `WeakSet<Instrument>` | Instrumentos actualmente en vitrina |
| `WeakMap<Instrument, Stats>` | Caché de estadísticas computadas |
| `Symbol` | Clave privada del caché (ES2023) |

## 📚 Conceptos Aplicados

### Set — 20 pts
- [x] `Set` de categorías únicas — `categories.add(cat)` ignora automáticamente duplicados
- [x] `Set` de marcas únicas — `new Set(instruments.map(i => i.brand))`
- [x] `Set` de tags por instrumento — cada instrumento tiene su propio `Set`
- [x] Registros con IDs únicos validados con `inventory.has(id)`

### Operaciones de Sets — 20 pts
- [x] `union(setA, setB)` — `new Set([...setA, ...setB])`
- [x] `intersection(setA, setB)` — `filter(item => setB.has(item))`
- [x] `difference(setA, setB)` — `filter(item => !setB.has(item))`
- [x] `isSubset(setA, setB)` — `every(item => setB.has(item))`
- [x] Operaciones aplicadas a marcas por categoría y categorías por stock

### Map — 20 pts
- [x] `Map<id, Instrument>` — inventario principal con CRUD completo
- [x] `Map<category, Set<Instrument>>` — agrupación por categoría
- [x] `Map<timestamp, Operation>` — historial de operaciones
- [x] `Object.fromEntries()` (ES2019) — convierte el Map a objeto plano

### WeakSet — 20 pts
- [x] `WeakSet` de instrumentos en vitrina — `onDisplay.add(instrument)`
- [x] `onDisplay.has(instrument)` — verificación de estado sin iterar
- [x] `onDisplay.delete(instrument)` — al eliminar el instrumento
- [x] Referencias débiles: si el instrumento se elimina, el WeakSet no lo retiene

### WeakMap — 20 pts
- [x] `WeakMap<Instrument, Stats>` — caché de estadísticas calculadas
- [x] `statsCache.has(instrument)` — verificar si el caché existe
- [x] `statsCache.set(instrument, stats)` — guardar en caché
- [x] `statsCache.delete(instrument)` — invalidar caché individual
- [x] `Symbol("instrumentStats")` — clave privada única (ES2023)

## 🚀 Cómo Ejecutar
> ⚠️ Requiere Live Server (usa `type="module"`).

1. Abrir en VS Code → Click derecho en `index.html` → **Open with Live Server**
2. Abrir DevTools (F12) → Consola para ver los logs de Sets/Maps

## 🎯 Autoevaluación

| Criterio | Puntos | Estimado |
|---|---|---|
| Registro de entidades únicas (Map + Set) | 20 | 20 |
| Gestión de categorías con Set | 20 | 20 |
| Operaciones de Sets (unión, intersección, diferencia) | 20 | 20 |
| Sistema de estados con WeakSet | 20 | 20 |
| Caché con WeakMap + Symbol | 20 | 20 |
| **Total** | **100** | **100** |