// ============================================================
// 🎸 ARMONÍA MUSIC STORE — Gestor de Inventario
// Bootcamp JavaScript ES2023 — Semana 2
// Dominio: Tienda de Instrumentos Musicales (E-Commerce & Retail)
// Conceptos: Spread/Rest, Array methods, Object enhancements,
//            Default params, LocalStorage, Inmutabilidad
// ============================================================

// ============================================================
// MODELO DE DATOS — Estructura del instrumento (dominio propio)
// ============================================================

/*
  Instrumento musical:
  {
    id          : Number  — identificador único (Date.now())
    name        : String  — nombre del instrumento
    description : String  — descripción opcional
    active      : Boolean — true = en stock / false = agotado
    priority    : String  — "high" | "medium" | "low" (demanda)
    category    : String  — "cuerdas" | "teclados" | "percusion" | "vientos" | "accesorios"
    price       : Number  — precio en COP
    stock       : Number  — unidades disponibles
    brand       : String  — marca del instrumento
    createdAt   : String  — fecha ISO de creación
    updatedAt   : String | null — fecha ISO de última edición
  }
*/

// ============================================================
// CONSTANTES Y ESTADO INICIAL
// ============================================================

const STORAGE_KEY = "armonia_instruments"; // clave localStorage

// Datos iniciales de ejemplo con separadores numéricos ES2023
const INITIAL_INSTRUMENTS = [
  {
    id: 1,
    name: "Guitarra Eléctrica Fender Stratocaster",
    description: "Guitarra de cuerpo sólido con pastillas single-coil, ideal para rock y blues.",
    active: true,
    priority: "high",
    category: "cuerdas",
    price: 3_500_000,
    stock: 5,
    brand: "Fender",
    createdAt: "2025-01-10",
    updatedAt: null,
  },
  {
    id: 2,
    name: "Piano Digital Yamaha P-45",
    description: "Piano digital portátil con 88 teclas pesadas y sonido auténtico.",
    active: true,
    priority: "high",
    category: "teclados",
    price: 2_800_000,
    stock: 3,
    brand: "Yamaha",
    createdAt: "2025-01-12",
    updatedAt: null,
  },
  {
    id: 3,
    name: "Batería Acústica Pearl Export",
    description: "Set completo de batería para estudios y presentaciones en vivo.",
    active: true,
    priority: "medium",
    category: "percusion",
    price: 4_200_000,
    stock: 2,
    brand: "Pearl",
    createdAt: "2025-01-15",
    updatedAt: null,
  },
  {
    id: 4,
    name: "Bajo Eléctrico Ibanez GSR200",
    description: "Bajo de cuerpo sólido, perfecto para principiantes y músicos intermedios.",
    active: false,
    priority: "medium",
    category: "cuerdas",
    price: 1_800_000,
    stock: 0,
    brand: "Ibanez",
    createdAt: "2025-01-18",
    updatedAt: null,
  },
  {
    id: 5,
    name: "Saxofón Alto Yamaha YAS-280",
    description: "Saxofón alto de nivel iniciación con excelente respuesta de sonido.",
    active: true,
    priority: "low",
    category: "vientos",
    price: 3_100_000,
    stock: 4,
    brand: "Yamaha",
    createdAt: "2025-01-20",
    updatedAt: null,
  },
  {
    id: 6,
    name: "Teclado Controlador Arturia MiniLab Mk3",
    description: "Controlador MIDI compacto con 25 teclas y pads de percusión.",
    active: true,
    priority: "high",
    category: "teclados",
    price: 680_000,
    stock: 8,
    brand: "Arturia",
    createdAt: "2025-02-01",
    updatedAt: null,
  },
  {
    id: 7,
    name: "Violín 4/4 Stentor Student II",
    description: "Violín de estudio para principiantes con estuche y arco incluido.",
    active: false,
    priority: "low",
    category: "cuerdas",
    price: 950_000,
    stock: 0,
    brand: "Stentor",
    createdAt: "2025-02-05",
    updatedAt: null,
  },
];

// ============================================================
// 1. ESTADO Y PERSISTENCIA — LocalStorage
// ============================================================

// Carga instrumentos desde LocalStorage (o usa los iniciales)
const loadItems = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  // Si hay datos guardados los parsea, sino retorna copia de los iniciales
  return stored ? JSON.parse(stored) : [...INITIAL_INSTRUMENTS]; // spread: copia del array
};

// Guarda el array de instrumentos en LocalStorage
const saveItems = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

// Retorna el estado inicial de los filtros — default parameters
const getInitialFilters = ({
  status = "all",
  category = "all",
  priority = "all",
  query = "",
} = {}) => ({ status, category, priority, query }); // object shorthand

// ============================================================
// ESTADO DE LA APLICACIÓN (let — valores mutables)
// ============================================================

let instruments = loadItems();          // array principal
let filters = getInitialFilters();      // filtros activos
let editingId = null;                   // ID del instrumento en edición
let currentTheme = localStorage.getItem("theme") ?? "dark"; // nullish coalescing (??)

// ============================================================
// 2. CRUD — Spread Operator + Array Methods (inmutabilidad)
// ============================================================

// Crea un nuevo instrumento con spread operator
// Rest parameter: ...extraProps permite propiedades adicionales futuras
const createItem = ({ name, description = "", active, priority, category, price, stock, brand = "Sin marca", ...extraProps }) => ({
  id: Date.now(),
  name,
  description,
  active: stock > 0,             // activo automáticamente si hay stock
  priority,
  category,
  price: Number(price),
  stock: Number(stock),
  brand,
  createdAt: new Date().toISOString().split("T")[0],
  updatedAt: null,
  ...extraProps,                 // spread: incluye cualquier prop extra
});

// Actualiza un instrumento usando map (inmutable — no muta el array)
const updateItem = (items, id, updates) =>
  items.map((item) =>
    item.id === id
      ? { ...item, ...updates, updatedAt: new Date().toISOString().split("T")[0] } // spread: copia + sobreescribe
      : item
  );

// Elimina un instrumento usando filter (inmutable)
const deleteItem = (items, id) => items.filter((item) => item.id !== id);

// Alterna el estado activo/inactivo de un instrumento
const toggleItemActive = (items, id) =>
  items.map((item) =>
    item.id === id ? { ...item, active: !item.active } : item // spread inmutable
  );

// ============================================================
// 3. FILTROS — filter + encadenamiento de métodos
// ============================================================

// Filtra por estado (all / active / inactive) — default parameter
const filterByStatus = (items, status = "all") => {
  if (status === "all") return items;
  return items.filter(({ active }) => (status === "active" ? active : !active));
};

// Filtra por categoría — default parameter
const filterByCategory = (items, category = "all") =>
  category === "all" ? items : items.filter((item) => item.category === category);

// Filtra por prioridad/demanda — default parameter
const filterByPriority = (items, priority = "all") =>
  priority === "all" ? items : items.filter((item) => item.priority === priority);

// Busca en nombre y descripción (case-insensitive)
const searchItems = (items, query = "") => {
  if (!query.trim()) return items;
  const lowerQuery = query.toLowerCase();
  return items.filter(
    ({ name, description, brand }) =>
      name.toLowerCase().includes(lowerQuery) ||
      description.toLowerCase().includes(lowerQuery) ||
      brand.toLowerCase().includes(lowerQuery)
  );
};

// Aplica TODOS los filtros encadenando métodos — inmutable
const applyFilters = (items, { status, category, priority, query }) =>
  [items]                                     // wrap en array para encadenar
    .map((arr) => filterByStatus(arr, status))
    .map((arr) => filterByCategory(arr, category))
    .map((arr) => filterByPriority(arr, priority))
    .map((arr) => searchItems(arr, query))
    .at(0); // Array.prototype.at() — ES2022

// ============================================================
// 4. ESTADÍSTICAS — reduce + object enhancements
// ============================================================

// Calcula todas las estadísticas usando reduce
const getStats = (items) => {
  const base = {
    total: items.length,
    active: 0,
    inactive: 0,
    totalValue: 0,
    avgPrice: 0,
    totalStock: 0,
    byCategory: {},
    byPriority: { high: 0, medium: 0, low: 0 },
  };

  const stats = items.reduce((acc, { active, price, stock, category, priority }) => {
    // Contadores de estado — object shorthand en propiedades computadas
    const activeKey = active ? "active" : "inactive"; // computed property name
    return {
      ...acc,                                    // spread: copia acumulador
      [activeKey]: acc[activeKey] + 1,           // computed property name dinámico
      totalValue: acc.totalValue + price * stock,
      totalStock: acc.totalStock + stock,
      byCategory: {
        ...acc.byCategory,
        [category]: (acc.byCategory?.[category] ?? 0) + 1, // optional chaining + nullish
      },
      byPriority: {
        ...acc.byPriority,
        [priority]: acc.byPriority[priority] + 1,
      },
    };
  }, base);

  // Precio promedio calculado después del reduce
  return {
    ...stats,
    avgPrice: items.length > 0 ? Math.round(stats.totalValue / stats.totalStock || 0) : 0,
  };
};

// Agrupa instrumentos por categoría usando reduce
const getItemsByCategory = (items) =>
  items.reduce((acc, item) => {
    // Object.hasOwn() — ES2022, alternativa moderna a hasOwnProperty
    const key = item.category;
    return {
      ...acc,
      [key]: Object.hasOwn(acc, key) ? [...acc[key], item] : [item],
    };
  }, {});

// ============================================================
// 5. RENDERIZADO — map + template literals
// ============================================================

// Mapa de categorías — object shorthand + computed names
const CATEGORY_CONFIG = {
  cuerdas:    { label: "Cuerdas",    emoji: "🎸" },
  teclados:   { label: "Teclados",   emoji: "🎹" },
  percusion:  { label: "Percusión",  emoji: "🥁" },
  vientos:    { label: "Vientos",    emoji: "🎷" },
  accesorios: { label: "Accesorios", emoji: "🎵" },
};

// Mapa de prioridades
const PRIORITY_CONFIG = {
  high:   { label: "Alta",   color: "priority-high" },
  medium: { label: "Media",  color: "priority-medium" },
  low:    { label: "Baja",   color: "priority-low" },
};

// Formatea precio en COP
const formatPrice = (price) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(price);

// Renderiza un instrumento individual — destructuring en parámetros
const renderItem = ({ id, name, description, active, priority, category, price, stock, brand, createdAt }) => {
  // Object.hasOwn para verificar categoría válida — ES2022
  const catConfig  = Object.hasOwn(CATEGORY_CONFIG, category) ? CATEGORY_CONFIG[category] : { label: category, emoji: "🎵" };
  const prioConfig = Object.hasOwn(PRIORITY_CONFIG, priority) ? PRIORITY_CONFIG[priority] : { label: priority, color: "" };

  return `
    <div class="item-card ${!active ? "item-inactive" : ""}" data-id="${id}">
      <div class="item-card-left">
        <span class="item-emoji">${catConfig.emoji}</span>
      </div>
      <div class="item-card-body">
        <div class="item-card-header">
          <h4 class="item-name">${name}</h4>
          <div class="item-badges">
            <span class="badge badge-category">${catConfig.label}</span>
            <span class="badge ${prioConfig.color}">⚡ ${prioConfig.label} demanda</span>
            <span class="badge ${active ? "badge-active" : "badge-inactive"}">
              ${active ? "✅ En stock" : "❌ Agotado"}
            </span>
          </div>
        </div>
        ${description ? `<p class="item-description">${description}</p>` : ""}
        <div class="item-meta">
          <span>🏷️ ${brand}</span>
          <span>💰 ${formatPrice(price)}</span>
          <span>📦 ${stock} uds.</span>
          <span class="item-date">📅 ${createdAt}</span>
        </div>
      </div>
      <div class="item-card-actions">
        <button class="btn btn-sm btn-edit" data-id="${id}" title="Editar">✏️</button>
        <button class="btn btn-sm btn-toggle" data-id="${id}" title="${active ? "Marcar agotado" : "Marcar en stock"}">
          ${active ? "📤" : "📥"}
        </button>
        <button class="btn btn-sm btn-delete" data-id="${id}" title="Eliminar">🗑️</button>
      </div>
    </div>
  `;
};

// Renderiza la lista completa usando map
const renderItems = (items) => {
  const list = document.getElementById("items-list");
  const count = document.getElementById("items-count");

  count.textContent = `${items.length} instrumento${items.length !== 1 ? "s" : ""}`;

  list.innerHTML = items.length > 0
    ? items.map(renderItem).join("")                        // map: transforma cada item a HTML
    : `<div class="empty-state">🎵 No se encontraron instrumentos con esos filtros</div>`;
};

// Renderiza las estadísticas
const renderStats = (stats) => {
  const { total, active, inactive, totalValue, avgPrice, totalStock, byCategory, byPriority } = stats;

  // Construye items de stats con map sobre un array — object shorthand
  const statsData = [
    { icon: "🎸", value: total,                          label: "Total instrumentos" },
    { icon: "✅", value: active,                         label: "En stock" },
    { icon: "❌", value: inactive,                       label: "Agotados" },
    { icon: "📦", value: totalStock,                     label: "Unidades totales" },
    { icon: "💰", value: formatPrice(totalValue),        label: "Valor del inventario" },
    { icon: "📊", value: formatPrice(avgPrice || 0),     label: "Precio promedio" },
    { icon: "🔴", value: byPriority.high ?? 0,           label: "Demanda alta" },
    { icon: "🟡", value: byPriority.medium ?? 0,         label: "Demanda media" },
  ];

  document.getElementById("stats-grid").innerHTML = statsData
    .map(({ icon, value, label }) => `
      <div class="stat-card">
        <span class="stat-icon">${icon}</span>
        <span class="stat-value">${value}</span>
        <span class="stat-label">${label}</span>
      </div>
    `)
    .join("");
};

// Actualiza stats rápidas en el header
const renderHeaderStats = (stats) => {
  document.getElementById("hs-total").textContent   = stats.total;
  document.getElementById("hs-active").textContent  = stats.active;
  document.getElementById("hs-inactive").textContent = stats.inactive;
};

// ============================================================
// 6. ACTUALIZACIÓN GENERAL DE LA VISTA
// ============================================================

const updateView = () => {
  const filtered = applyFilters(instruments, filters);  // aplica todos los filtros
  const stats    = getStats(instruments);               // siempre sobre el total

  renderItems(filtered);
  renderStats(stats);
  renderHeaderStats(stats);
  saveItems(instruments);                               // persistencia automática
};

// ============================================================
// 7. TOGGLE TEMA
// ============================================================

const toggleTheme = () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);
  document.getElementById("theme-icon").textContent = currentTheme === "dark" ? "🌙" : "☀️";
  localStorage.setItem("theme", currentTheme);
  showToast(`Tema ${currentTheme === "dark" ? "oscuro 🌙" : "claro ☀️"} activado`);
};

// ============================================================
// 8. TOAST
// ============================================================

const showToast = (message) => {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
};

// ============================================================
// 9. FORMULARIO — Crear y Editar
// ============================================================

// Limpia y resetea el formulario al estado inicial
const resetForm = () => {
  document.getElementById("instrument-form").reset();
  document.getElementById("f-id").value      = "";
  document.getElementById("form-title").textContent = "➕ Agregar Instrumento";
  document.getElementById("btn-submit").textContent = "💾 Guardar Instrumento";
  document.getElementById("btn-cancel-edit").classList.add("hidden");
  editingId = null;
};

// Carga datos de un instrumento en el formulario para editar
const loadItemIntoForm = (id) => {
  // find() para localizar el instrumento por ID
  const item = instruments.find((i) => i.id === id);
  if (!item) return;

  editingId = id;

  // Desestructuración para extraer campos del instrumento
  const { name, description, priority, category, price, stock, brand } = item;

  document.getElementById("f-id").value          = id;
  document.getElementById("f-name").value        = name;
  document.getElementById("f-description").value = description;
  document.getElementById("f-category").value    = category;
  document.getElementById("f-priority").value    = priority;
  document.getElementById("f-price").value       = price;
  document.getElementById("f-stock").value       = stock;
  document.getElementById("f-brand").value       = brand;

  document.getElementById("form-title").textContent = "✏️ Editar Instrumento";
  document.getElementById("btn-submit").textContent = "💾 Actualizar";
  document.getElementById("btn-cancel-edit").classList.remove("hidden");

  // Scroll suave al formulario
  document.getElementById("section-form").scrollIntoView({ behavior: "smooth" });
};

// Maneja el submit del formulario (crear o editar)
const handleFormSubmit = (e) => {
  e.preventDefault();

  // Extrae valores del formulario — object shorthand en el objeto resultante
  const formData = {
    name:        document.getElementById("f-name").value.trim(),
    description: document.getElementById("f-description").value.trim(),
    category:    document.getElementById("f-category").value,
    priority:    document.getElementById("f-priority").value,
    price:       document.getElementById("f-price").value,
    stock:       document.getElementById("f-stock").value,
    brand:       document.getElementById("f-brand").value.trim(),
  };

  if (editingId) {
    // EDICIÓN: updateItem usa map + spread (inmutable)
    instruments = updateItem(instruments, editingId, formData);
    showToast(`✅ "${formData.name}" actualizado`);
  } else {
    // CREACIÓN: createItem + spread para agregar al array (inmutable)
    const newItem = createItem(formData);
    instruments   = [...instruments, newItem]; // spread: nuevo array sin mutar
    showToast(`🎸 "${formData.name}" agregado al inventario`);
  }

  resetForm();
  updateView();
};

// ============================================================
// 10. EVENT LISTENERS
// ============================================================

// Formulario
document.getElementById("instrument-form").addEventListener("submit", (e) => handleFormSubmit(e));
document.getElementById("btn-cancel-edit").addEventListener("click", () => resetForm());

// Tema
document.getElementById("btn-theme").addEventListener("click", () => toggleTheme());

// Búsqueda en tiempo real
document.getElementById("search-input").addEventListener("input", ({ target }) => {
  filters = { ...filters, query: target.value }; // spread: actualiza solo query
  updateView();
});

// Filtro por estado (botones)
document.getElementById("filter-status").addEventListener("click", ({ target }) => {
  if (!target.dataset.status) return;
  document.querySelectorAll("#filter-status .btn-filter").forEach((b) => b.classList.remove("active"));
  target.classList.add("active");
  filters = { ...filters, status: target.dataset.status }; // spread inmutable
  updateView();
});

// Filtro por categoría
document.getElementById("filter-category").addEventListener("change", ({ target }) => {
  filters = { ...filters, category: target.value };
  updateView();
});

// Filtro por prioridad
document.getElementById("filter-priority").addEventListener("change", ({ target }) => {
  filters = { ...filters, priority: target.value };
  updateView();
});

// Acciones en la lista (delegación de eventos)
document.getElementById("items-list").addEventListener("click", ({ target }) => {
  const btn = target.closest("[data-id]");
  if (!btn) return;

  const id = Number(btn.dataset.id);

  if (btn.classList.contains("btn-edit")) {
    // Editar — find()
    loadItemIntoForm(id);

  } else if (btn.classList.contains("btn-toggle")) {
    // Toggle activo/inactivo — map + spread (inmutable)
    instruments = toggleItemActive(instruments, id);
    const item  = instruments.find((i) => i.id === id);
    showToast(`${item.active ? "✅ En stock" : "❌ Agotado"}: ${item.name}`);
    updateView();

  } else if (btn.classList.contains("btn-delete")) {
    // Eliminar — filter (inmutable)
    const item = instruments.find((i) => i.id === id);
    if (confirm(`¿Eliminar "${item?.name}"?`)) {
      instruments = deleteItem(instruments, id);
      showToast(`🗑️ "${item?.name}" eliminado`);
      if (editingId === id) resetForm();
      updateView();
    }
  }
});

// ============================================================
// INICIALIZACIÓN
// ============================================================

// Aplicar tema guardado
document.documentElement.setAttribute("data-theme", currentTheme);
document.getElementById("theme-icon").textContent = currentTheme === "dark" ? "🌙" : "☀️";

// Render inicial
updateView();

// Log de arranque con template literal + desestructuración
const { total, active, inactive } = getStats(instruments);
console.log(`🎸 Armonía Music Store — Gestor de Inventario cargado`);
console.log(`📦 ${total} instrumentos | ✅ ${active} en stock | ❌ ${inactive} agotados`);
console.log(`💾 Datos cargados desde: ${localStorage.getItem(STORAGE_KEY) ? "LocalStorage" : "datos iniciales"}`);