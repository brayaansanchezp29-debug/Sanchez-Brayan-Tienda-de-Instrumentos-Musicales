# 🎯 Validador de Formularios — Armonía Music Store

## 📋 Información
- **Nombre**: Brayan Alejandro Sancehz Pedroza
- **Fecha**: abril 2026
- **Dominio**: Tienda de Instrumentos Musicales
- **Semana**: 06 — Strings y RegExp Modernos

## 📋 Campos del Formulario

### Campos comunes (obligatorios por el bootcamp)
| Campo | Patrón RegExp | Descripción |
|---|---|---|
| Nombre | `/^[a-zA-ZÀ-ÿñÑ][a-zA-ZÀ-ÿñÑ\s.'-]{1,49}$/` | 2-50 chars, letras y espacios |
| Email | `/^(?<user>...)@(?<domain>...)\.(?<tld>...)$/` | Grupos de captura nombrados |
| Teléfono | `/^(?:\+57\s?)?(?:3[0-9]{2}|60[1-9])...$/` | Formato colombiano |
| Contraseña | `/^.{8,}$/` + checks individuales | Barra de fortaleza 0-7 |
| Confirmar | Comparación directa | Debe coincidir |
| Fecha | `/^(?<day>\d{2})\/(?<month>\d{2})\/(?<year>\d{4})$/` | DD/MM/YYYY, edad ≥ 16 |
| URL | `/^https?:\/\/...$/` | http o https válido |

### Campos específicos del dominio (mínimo 3 — ✅ cumplido)
| Campo | Patrón RegExp | Descripción |
|---|---|---|
| Código instrumento | `/^[A-Z]{2,4}-\d{3,5}$/` | GTR-001, BAJO-042, TIM-001 |
| Precio COP | `/^(?:[1-9]\d{0,2}(?:\.\d{3})*)$/` | $1.000 — $999.999.999 |
| Marca | `/^[a-zA-ZÀ-ÿñÑ0-9][a-zA-ZÀ-ÿñÑ0-9\s'&.-]{1,29}$/` | Fabricante del instrumento |

## 📚 Conceptos de la Semana Aplicados

- [x] **RegExp con grupos de captura nombrados** — `(?<day>\d{2})`, `(?<user>...)`, `(?<domain>...)`
- [x] **`matchAll()` con flag `/d` (ES2022)** — Extrae emails con posiciones exactas
- [x] **`replaceAll()`** — Sanitización XSS (reemplaza `<`, `>`, `&`, `"`, `'`)
- [x] **`trimStart()` / `trimEnd()`** — Limpieza de inputs en `sanitizeInput()`
- [x] **`includes()`** — Verificar dominios sospechosos en email
- [x] **`startsWith()`** — Validar que URL comienza con `http://` o `https://`
- [x] **`endsWith()`** — Detectar si URL termina en extensión de imagen
- [x] **Tagged templates** — Función `errorMsg` para mensajes de error formateados
- [x] **Validación en tiempo real** — `input` event en cada campo
- [x] **Formato automático** — teléfono, precio COP, código instrumento
- [x] **Barra de fortaleza de contraseña** — 7 niveles con colores
- [x] **Sanitización XSS** — función `sanitizeInput()` aplicada a todos los campos
- [x] **Accesibilidad** — `aria-label`, `aria-describedby`, `aria-live` en todos los campos

## 🚀 Cómo Ejecutar
> ⚠️ Requiere Live Server (usa `type="module"`).

1. Abrir en VS Code → Click derecho en `index.html` → **Open with Live Server**

## 🎯 Autoevaluación

| Criterio | Peso | Estimado |
|---|---|---|
| Funcionalidad (todos los campos válidos, mensajes, tiempo real, formato automático) | 40% | 40% |
| Código (RegExp correctas, métodos modernos, DRY, sanitización) | 30% | 30% |
| UX (feedback visual, barra fortaleza, no permite envío con errores) | 20% | 20% |
| Extras (matchAll /d, tagged templates, aria, edge cases) | 10% | 10% |
| **Total** | **100%** | **100%** |