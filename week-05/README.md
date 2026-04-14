# 🎯 Panel de Análisis de Datos — Armonía Music Store

## 📋 Información
- **Nombre**: Brayan Alejandro Sanchez Pedroza
- **Fecha**: Marzo 2026
- **Dominio**: Tienda de Instrumentos Musicales
- **Semana**: 05 — Arrays Avanzados

## 🗂 Estructura de Datos

```
salesData[] (15 registros)           ← registros principales
└── instruments[]                    ← items anidados (2-3 por venta)
    ├── name, category, brand
    ├── price, qty, discount
    └── netValue (calculado)

Métricas: price, qty, discount → netValue = price * qty * (1 - discount/100)
Agrupadores: category, branch, seller, date (mes)
```

## 📚 Métodos ES2023 Aplicados

### Métodos de Arrays — 50 pts

| Método | Uso en el proyecto |
|---|---|
| `flatMap()` | Aplanar todos los instrumentos de todas las ventas con metadata |
| `toSorted()` | Top instrumentos por valor neto, ranking por categoría, ventas por fecha **sin mutar** |
| `toReversed()` | Ventas en orden cronológico inverso **sin mutar** |
| `with(i, val)` | Marcar venta como "priority" en índice específico **sin mutar** |
| `findLast()` | Última venta con total ≥ $5M |
| `findLastIndex()` | Índice de la última venta "completed" |
| `Array.from()` | Generar meses únicos desde Set, últimos N meses, marcas únicas |
| `flat()` | Implícito en flatMap (1 nivel) |

### Agregaciones con reduce() — 25 pts

| Función | Descripción |
|---|---|
| `getGeneralStats()` | Reduce en una pasada: revenue, items, max, min, byCategory |
| `getStatsByBranch()` | flatMap + reduce por sucursal |
| `getMonthlyTrend()` | Array.from + flatMap + reduce por mes |
| `getSaleTotals()` | map + reduce para total por venta |
| `groupByCategory()` | reduce para agrupar instrumentos |

### Funcionalidad — 25 pts
- [x] Dashboard con 8 secciones de análisis
- [x] Top 8 instrumentos por valor neto
- [x] Revenue por sucursal
- [x] Tendencia mensual con gráfico de barras
- [x] Demostración de `findLast` / `findLastIndex`
- [x] Demostración de `with()` y `toReversed()` con prueba de inmutabilidad
- [x] Pipeline complejo encadenado
- [x] Demostración de `Array.from()`
- [x] Filtro interactivo por rango de fechas
- [x] 15 registros con items anidados (45+ líneas de instrumentos)

## 🚀 Cómo Ejecutar
> ⚠️ Requiere Live Server (usa `import` / `export`).

1. Abrir en VS Code → Click derecho en `index.html` → **Open with Live Server**

## 🎯 Autoevaluación

| Criterio | Peso | Estimado |
|---|---|---|
| flatMap(), toSorted(), findLast(), with(), encadenamiento | 50 pts | 50 |
| reduce() para agregaciones | 25 pts | 25 |
| Dashboard funcional + filtros + datos del dominio | 25 pts | 25 |
| **Total** | **100 pts** | **100** |