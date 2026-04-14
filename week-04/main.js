// ============================================================
// main.js — Punto de entrada de la aplicación
// Bootcamp JavaScript ES2023 — Semana 4
// Dominio: Tienda de Instrumentos Musicales
// ============================================================

// Importaciones estáticas — barrel exports
import { initManager, getInstruments }                    from "./services/index.js";
import { renderList, renderHeaderStats, renderCount,
         renderCategoryOptions, renderCategoryFilters,
         showToast }                                       from "./ui/render.js";
import { initForm, initListEvents, initFilters,
         initReportsButton, initExportButton,
         initTheme, refreshView }                          from "./ui/events.js";
import { APP_CONFIG }                                      from "./config.js";

// Destructuring de la configuración para el log de inicio
const { APP_NAME, VERSION } = APP_CONFIG;

// ── Función principal de arranque ─────────────────────────────
const bootstrap = () => {
  // 1. Inicializar datos (carga LocalStorage o datos iniciales)
  initManager();

  // 2. Inicializar tema
  initTheme();

  // 3. Poblar selects de categorías (formulario y filtros)
  renderCategoryOptions("fi-category");
  renderCategoryFilters();

  // 4. Render inicial de la lista
  const instruments = getInstruments();
  renderList(instruments);
  renderCount(instruments.length);
  renderHeaderStats(instruments);

  // 5. Inicializar formulario y eventos
  initForm();
  initListEvents();
  initFilters();

  // 6. Inicializar botones de dynamic import
  initReportsButton();
  initExportButton();

  // 7. Log de arranque con destructuring de la config
  console.log(`🎸 ${APP_NAME} v${VERSION} — Sistema Modular ES2023 cargado`);
  console.log(`📦 ${instruments.length} instrumentos en inventario`);
  console.log(`🗂  Módulos: config | models | services | utils | ui | features (lazy)`);
};

// Ejecutar al cargar el DOM
document.addEventListener("DOMContentLoaded", bootstrap);