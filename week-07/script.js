// ============================================================
// script.js — Sistema de Gestión con Sets y Maps
// Bootcamp JavaScript ES2023 — Semana 7
// Dominio: Tienda de Instrumentos Musicales (E-Commerce & Retail)
//
// Estructuras utilizadas:
//   Set      → categorías únicas, marcas únicas, tags por instrumento
//   Map      → inventario principal (id → instrumento), datos por categoría
//   WeakSet  → instrumentos "en vitrina" (estado activo, sin leak)
//   WeakMap  → caché de estadísticas computadas por objeto instrumento
//   Symbol   → clave privada en WeakMap (ES2023)
// ============================================================

// ============================================================
// 1. DATOS INICIALES — Objetos que servirán como claves de WeakMap/WeakSet
// ============================================================

// Objetos instrumento (necesitan ser referencias reales para WeakMap/WeakSet)
const createInstrument = (id, name, category, brand, price, stock) =>
  ({ id, name, category, brand, price, stock, tags: new Set() });

// Instancias iniciales del catálogo
const inst = {
  g1: createInstrument("GTR-001", "Guitarra Eléctrica Fender Stratocaster", "cuerdas",    "Fender",  3_500_000, 5),
  g2: createInstrument("GTR-002", "Guitarra Acústica Takamine GD20",         "cuerdas",    "Takamine",1_650_000, 3),
  g3: createInstrument("BAJO-001","Bajo Eléctrico Ibanez GSR200",            "cuerdas",    "Ibanez",  1_800_000, 0),
  p1: createInstrument("TEC-001", "Piano Digital Yamaha P-45",               "teclados",   "Yamaha",  2_800_000, 3),
  p2: createInstrument("TEC-002", "Teclado Controlador Arturia MiniLab Mk3", "teclados",   "Arturia", 680_000,   8),
  p3: createInstrument("TEC-003", "Sintetizador Korg Minilogue XD",          "teclados",   "Korg",    4_200_000, 1),
  b1: createInstrument("BAT-001", "Batería Acústica Pearl Export",           "percusion",  "Pearl",   4_200_000, 2),
  b2: createInstrument("BAT-002", "Batería Electrónica Roland TD-17KV",      "percusion",  "Roland",  6_800_000, 1),
  w1: createInstrument("VIE-001", "Saxofón Alto Yamaha YAS-280",             "vientos",    "Yamaha",  3_100_000, 4),
  w2: createInstrument("VIE-002", "Trompeta Bach TR300H",                    "vientos",    "Bach",    2_200_000, 3),
  a1: createInstrument("ACC-001", "Cuerdas D'Addario EXL110",                "accesorios", "D'Addario",45_000,   20),
  a2: createInstrument("ACC-002", "Pedal de Efectos Boss DS-1",              "accesorios", "Boss",    280_000,   6),
};

// ============================================================
// 2. Map — INVENTARIO PRINCIPAL (id → objeto instrumento)
// ============================================================

// Map con clave string (ID) → valor objeto instrumento
const inventory = new Map(Object.values(inst).map(i => [i.id, i]));

// Métodos del inventario
const addInstrument    = (instrument) => {
  if (inventory.has(instrument.id)) return false; // evita duplicados
  inventory.set(instrument.id, instrument);
  return true;
};
const removeInstrument = (id)        => inventory.delete(id);
const getInstrument    = (id)        => inventory.get(id) ?? null;
const hasInstrument    = (id)        => inventory.has(id);

// Convierte el Map a array para iteración
const getAllInstruments = ()          => [...inventory.values()];

// ============================================================
// 3. Set — CATEGORÍAS ÚNICAS (unicidad garantizada por Set)
// ============================================================

// Set de categorías activas en el inventario
const categories = new Set(getAllInstruments().map(({ category }) => category));

// Set de marcas únicas
const brands = new Set(getAllInstruments().map(({ brand }) => brand));

// Agrega una categoría al Set (Set ignora duplicados automáticamente)
const addCategory = (cat) => categories.add(cat);
const hasCategory = (cat) => categories.has(cat);

// ============================================================
// 4. Map — DATOS POR CATEGORÍA (category → Set de instrumentos)
//    Combina Map (categoría como clave) + Set (instrumentos únicos)
// ============================================================

// Construye un Map donde cada clave es una categoría
// y el valor es un Set con los objetos instrumento de esa categoría
const buildCategoryMap = () => {
  const catMap = new Map();
  for (const instrument of inventory.values()) {
    const { category } = instrument;
    if (!catMap.has(category)) catMap.set(category, new Set());
    catMap.get(category).add(instrument);
  }
  return catMap;
};

const categoryMap = buildCategoryMap(); // Map<string, Set<Instrument>>

// Obtiene instrumentos de una categoría como array
const getByCategory = (cat) =>
  [...(categoryMap.get(cat) ?? new Set())];

// ============================================================
// 5. Set — SISTEMA DE TAGS POR INSTRUMENTO
//    Cada instrumento tiene su propio Set de etiquetas
// ============================================================

// Asigna tags iniciales a algunos instrumentos
inst.g1.tags.add("bestseller").add("oferta").add("profesional");
inst.p1.tags.add("bestseller").add("pesado");
inst.b1.tags.add("profesional").add("completo");
inst.p3.tags.add("profesional").add("sintetizador");
inst.w1.tags.add("principiante").add("oferta");
inst.b2.tags.add("electronico").add("profesional");

const addTag    = (instrument, tag) => instrument.tags.add(tag);
const removeTag = (instrument, tag) => instrument.tags.delete(tag);
const hasTags   = (instrument)      => instrument.tags.size > 0;

// ============================================================
// 6. OPERACIONES DE SETS — Unión, Intersección, Diferencia
//    (implementadas como funciones puras que retornan nuevos Sets)
// ============================================================

// Unión: todos los elementos de A y B (sin duplicados — garantizado por Set)
const union = (setA, setB) => new Set([...setA, ...setB]);

// Intersección: solo los elementos presentes en ambos Sets
const intersection = (setA, setB) =>
  new Set([...setA].filter(item => setB.has(item)));

// Diferencia: elementos de A que NO están en B
const difference = (setA, setB) =>
  new Set([...setA].filter(item => !setB.has(item)));

// Subset: ¿setA es subconjunto de setB?
const isSubset = (setA, setB) => [...setA].every(item => setB.has(item));

// ── Operaciones específicas del dominio ──────────────────────

// Marcas de cuerdas
const stringBrands = new Set(
  getAllInstruments()
    .filter(({ category }) => category === "cuerdas")
    .map(({ brand }) => brand)
);

// Marcas de teclados
const keyboardBrands = new Set(
  getAllInstruments()
    .filter(({ category }) => category === "teclados")
    .map(({ brand }) => brand)
);

// Categorías que tienen productos con stock > 0
const inStockCategories = new Set(
  getAllInstruments()
    .filter(({ stock }) => stock > 0)
    .map(({ category }) => category)
);

// Categorías que tienen productos agotados
const outOfStockCategories = new Set(
  getAllInstruments()
    .filter(({ stock }) => stock === 0)
    .map(({ category }) => category)
);

// ============================================================
// 7. WeakSet — INSTRUMENTOS EN VITRINA (estado activo)
//    WeakSet: referencias débiles → no previene garbage collection
// ============================================================

// WeakSet solo acepta objetos como miembros
const onDisplay = new WeakSet();

// Poner en vitrina (activar)
const putOnDisplay    = (instrument) => {
  onDisplay.add(instrument);
};
// Quitar de vitrina (desactivar)
const removeFromDisplay = (instrument) => onDisplay.delete(instrument);
// Verificar si está en vitrina
const isOnDisplay     = (instrument) => onDisplay.has(instrument);

// Activar algunos instrumentos inicialmente
[inst.g1, inst.p1, inst.b1, inst.w1, inst.p3, inst.b2].forEach(putOnDisplay);

// ============================================================
// 8. WeakMap — CACHÉ DE ESTADÍSTICAS (cálculos costosos)
//    Symbol como clave privada (ES2023)
// ============================================================

// Symbol para identificar la clave de caché (privado, único)
const CACHE_KEY = Symbol("instrumentStats"); // Symbol ES2023

// WeakMap: clave = objeto instrumento → valor = estadísticas cacheadas
const statsCache = new WeakMap();

// Calcula estadísticas de un instrumento (simulación de cálculo "costoso")
const computeStats = (instrument) => {
  const { price, stock, category } = instrument;
  return {
    totalValue:  price * stock,
    isAvailable: stock > 0,
    priceRange:  price < 500_000 ? "económico" : price < 2_000_000 ? "intermedio" : "premium",
    computedAt:  new Date().toISOString(),
  };
};

// Obtiene estadísticas desde caché, o las calcula y guarda si no existen
const getStats = (instrument) => {
  if (statsCache.has(instrument)) {
    return { ...statsCache.get(instrument), fromCache: true };
  }
  const stats = computeStats(instrument);
  statsCache.set(instrument, stats);
  return { ...stats, fromCache: false };
};

// Invalida el caché de un instrumento (p.ej. cuando cambia el stock)
const invalidateCache = (instrument) => statsCache.delete(instrument);

// Pre-calcula estadísticas para todos los instrumentos
getAllInstruments().forEach(getStats);

// ============================================================
// 9. Map — HISTORIAL DE OPERACIONES (log de eventos)
//    Clave = timestamp, Valor = descripción de la operación
// ============================================================

const operationLog = new Map();

const logOperation = (type, description) => {
  const key = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  operationLog.set(key, { type, description, timestamp: new Date().toLocaleTimeString("es-CO") });
};

// Log inicial
logOperation("init", `Sistema cargado con ${inventory.size} instrumentos`);
logOperation("init", `${categories.size} categorías activas: ${[...categories].join(", ")}`);
logOperation("init", `${brands.size} marcas únicas registradas`);

// ============================================================
// 10. Object.fromEntries() — Convertir Map a Objeto (ES2019)
// ============================================================

// Convierte el Map de categorías a un objeto plano
const categoriesToObject = () =>
  Object.fromEntries(
    [...categoryMap.entries()].map(([cat, set]) => [cat, [...set].map(({ name }) => name)])
  );

// Convierte el inventory Map a array de objetos para render
const inventoryToArray = () =>
  [...inventory.entries()].map(([id, inst]) => ({ ...inst, id }));

// ============================================================
// ─── CAPA DE INTERFAZ (DOM) ───
// ============================================================

const formatCurrency = (v) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(v);

const CAT_CONFIG = {
  cuerdas:    { label: "Cuerdas",    emoji: "🎸" },
  teclados:   { label: "Teclados",   emoji: "🎹" },
  percusion:  { label: "Percusión",  emoji: "🥁" },
  vientos:    { label: "Vientos",    emoji: "🎷" },
  accesorios: { label: "Accesorios", emoji: "🎵" },
};

const getCatInfo = (cat) => CAT_CONFIG[cat] ?? { label: cat, emoji: "🎵" };

// ── Toast ─────────────────────────────────────────────────────
const showToast = (msg) => {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
};

// ── Renderiza el inventario ───────────────────────────────────
const renderInventory = () => {
  const container = document.getElementById("inventory-list");
  const countEl   = document.getElementById("inv-count");
  const all       = getAllInstruments();
  countEl.textContent = `${inventory.size} instrumentos · ${categories.size} categorías · ${brands.size} marcas`;

  container.innerHTML = all.map((instrument) => {
    const { id, name, category, brand, price, stock, tags } = instrument;
    const { emoji, label } = getCatInfo(category);
    const stats   = getStats(instrument);
    const display = isOnDisplay(instrument);

    return `
      <div class="item-card ${!stock ? "item-inactive" : ""} ${display ? "item-display" : ""}" data-id="${id}">
        <div class="item-card-left">
          <span class="item-emoji">${emoji}</span>
          ${display ? `<span class="display-dot" title="En vitrina">●</span>` : ""}
        </div>
        <div class="item-card-body">
          <div class="item-card-header">
            <h4 class="item-name">${name}</h4>
            <div class="item-badges">
              <span class="badge badge-cat">${label}</span>
              <span class="badge ${stock > 0 ? "badge-active" : "badge-inactive"}">${stock > 0 ? `✅ Stock: ${stock}` : "❌ Agotado"}</span>
              <span class="badge badge-range">${stats.priceRange}</span>
              ${display ? `<span class="badge badge-display">🖼 Vitrina</span>` : ""}
              ${stats.fromCache ? `<span class="badge badge-cache">⚡ Cache</span>` : ""}
            </div>
          </div>
          <div class="item-meta">
            <span>🏷️ ${brand}</span>
            <span>💰 ${formatCurrency(price)}</span>
            <span>📦 Valor total: ${formatCurrency(stats.totalValue)}</span>
            ${tags.size > 0 ? `<span>🏷 Tags: ${[...tags].join(", ")}</span>` : ""}
          </div>
        </div>
        <div class="item-card-actions">
          <button class="btn btn-sm btn-toggle-display" data-id="${id}" title="${display ? "Quitar de vitrina" : "Poner en vitrina"}">
            ${display ? "🖼" : "⬜"}
          </button>
          <button class="btn btn-sm btn-remove" data-id="${id}" title="Eliminar">🗑️</button>
        </div>
      </div>
    `;
  }).join("") || `<div class="empty-state">🎵 No hay instrumentos registrados</div>`;
};

// ── Renderiza las operaciones de Sets ─────────────────────────
const renderSetOps = () => {
  const u     = union(stringBrands, keyboardBrands);
  const inter = intersection(stringBrands, keyboardBrands);
  const diff  = difference(stringBrands, keyboardBrands);
  const diff2 = difference(keyboardBrands, stringBrands);
  const inStockOnly = difference(inStockCategories, outOfStockCategories);

  document.getElementById("set-ops-container").innerHTML = `
    <div class="set-ops-grid">
      <div class="set-op-card">
        <h4>🎸 Marcas de Cuerdas</h4>
        <div class="set-tags">${[...stringBrands].map(b => `<span class="stag">${b}</span>`).join("")}</div>
        <small>Set.size = ${stringBrands.size}</small>
      </div>
      <div class="set-op-card">
        <h4>🎹 Marcas de Teclados</h4>
        <div class="set-tags">${[...keyboardBrands].map(b => `<span class="stag">${b}</span>`).join("")}</div>
        <small>Set.size = ${keyboardBrands.size}</small>
      </div>
      <div class="set-op-card op-union">
        <h4>⊔ Unión (todas)</h4>
        <div class="set-tags">${[...u].map(b => `<span class="stag">${b}</span>`).join("")}</div>
        <small>size = ${u.size}</small>
      </div>
      <div class="set-op-card op-intersection">
        <h4>∩ Intersección (comunes)</h4>
        <div class="set-tags">${inter.size ? [...inter].map(b => `<span class="stag">${b}</span>`).join("") : "<em>∅ vacío</em>"}</div>
        <small>size = ${inter.size}</small>
      </div>
      <div class="set-op-card op-diff">
        <h4>∖ Diferencia (Cuerdas − Teclados)</h4>
        <div class="set-tags">${[...diff].map(b => `<span class="stag">${b}</span>`).join("")}</div>
        <small>size = ${diff.size}</small>
      </div>
      <div class="set-op-card op-diff2">
        <h4>∖ Diferencia (Teclados − Cuerdas)</h4>
        <div class="set-tags">${[...diff2].map(b => `<span class="stag">${b}</span>`).join("")}</div>
        <small>size = ${diff2.size}</small>
      </div>
      <div class="set-op-card op-only">
        <h4>✅ Solo en stock (sin agotados)</h4>
        <div class="set-tags">${[...inStockOnly].map(c => {
          const { emoji, label } = getCatInfo(c);
          return `<span class="stag">${emoji} ${label}</span>`;
        }).join("")}</div>
        <small>size = ${inStockOnly.size}</small>
      </div>
      <div class="set-op-card op-all">
        <h4>🏷 Todas las marcas únicas</h4>
        <div class="set-tags">${[...brands].map(b => `<span class="stag">${b}</span>`).join("")}</div>
        <small>Set de marcas → size = ${brands.size}</small>
      </div>
    </div>
  `;
};

// ── Renderiza el estado WeakSet ───────────────────────────────
const renderDisplayState = () => {
  const all = getAllInstruments();
  const onDisplayList    = all.filter(isOnDisplay);
  const notDisplayList   = all.filter(i => !isOnDisplay(i));

  document.getElementById("weakset-container").innerHTML = `
    <div class="display-state">
      <div class="ds-col">
        <h4>🖼 En Vitrina (WeakSet) — ${onDisplayList.length}</h4>
        ${onDisplayList.map(({ name, category }) => {
          const { emoji } = getCatInfo(category);
          return `<div class="ds-item ds-active">${emoji} ${name}</div>`;
        }).join("") || "<em>Ninguno en vitrina</em>"}
      </div>
      <div class="ds-col">
        <h4>⬜ Fuera de Vitrina — ${notDisplayList.length}</h4>
        ${notDisplayList.map(({ name, category }) => {
          const { emoji } = getCatInfo(category);
          return `<div class="ds-item ds-inactive">${emoji} ${name}</div>`;
        }).join("") || "<em>Todos están en vitrina</em>"}
      </div>
    </div>
  `;
};

// ── Renderiza el log del WeakMap caché ────────────────────────
const renderCacheLog = () => {
  const all = getAllInstruments();
  const rows = all.map((inst) => {
    const stats = getStats(inst);
    return `
      <tr>
        <td>${inst.id}</td>
        <td>${inst.name.slice(0, 30)}…</td>
        <td>${formatCurrency(stats.totalValue)}</td>
        <td><span class="badge ${stats.priceRange === "premium" ? "badge-premium" : stats.priceRange === "intermedio" ? "badge-mid" : "badge-eco"}">${stats.priceRange}</span></td>
        <td><span class="badge ${stats.fromCache ? "badge-cache" : "badge-fresh"}">${stats.fromCache ? "⚡ Caché" : "🆕 Calculado"}</span></td>
      </tr>
    `;
  }).join("");

  document.getElementById("cache-table").innerHTML = `
    <table class="data-table">
      <thead><tr><th>ID</th><th>Instrumento</th><th>Valor Total</th><th>Rango</th><th>Estado Caché</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `;
};

// ── Renderiza el historial de operaciones (Map) ───────────────
const renderLog = () => {
  const logEl = document.getElementById("operation-log");
  const entries = [...operationLog.entries()].reverse().slice(0, 15);

  logEl.innerHTML = entries.map(([, { type, description, timestamp }]) => `
    <div class="log-entry log-${type}">
      <span class="log-time">${timestamp}</span>
      <span class="log-type">${type}</span>
      <span>${description}</span>
    </div>
  `).join("") || "<div class='log-entry'>Sin operaciones registradas</div>";
};

// ── Renderiza Map de categorías + Object.fromEntries ──────────
const renderCategoryMap = () => {
  const catEl = document.getElementById("category-map-container");

  catEl.innerHTML = [...categoryMap.entries()].map(([cat, set]) => {
    const { emoji, label } = getCatInfo(cat);
    return `
      <div class="cat-map-card">
        <div class="cat-map-header">
          <span>${emoji} ${label}</span>
          <span class="count-badge">Map[${cat}] → Set(${set.size})</span>
        </div>
        <div class="cat-map-items">
          ${[...set].map(({ name, stock }) =>
            `<span class="stag ${!stock ? "stag-out" : ""}">${name.split(" ").slice(0,3).join(" ")}</span>`
          ).join("")}
        </div>
      </div>
    `;
  }).join("");
};

// ── Formulario — Agregar instrumento ─────────────────────────
const initForm = () => {
  document.getElementById("add-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const id    = document.getElementById("f-id").value.trim().toUpperCase();
    const name  = document.getElementById("f-name").value.trim();
    const cat   = document.getElementById("f-cat").value;
    const brand = document.getElementById("f-brand").value.trim();
    const price = Number(document.getElementById("f-price").value);
    const stock = Number(document.getElementById("f-stock").value);

    if (!id || !name || !cat || !brand || !price) {
      showToast("❌ Completa todos los campos obligatorios."); return;
    }
    if (hasInstrument(id)) {
      showToast(`⚠️ Ya existe un instrumento con el código ${id}.`); return;
    }

    const newInst = createInstrument(id, name, cat, brand, price, stock);
    addInstrument(newInst);

    // Actualiza Sets y Map de categorías
    categories.add(cat);
    brands.add(brand);
    if (!categoryMap.has(cat)) categoryMap.set(cat, new Set());
    categoryMap.get(cat).add(newInst);

    // Pre-calcula estadísticas (WeakMap caché)
    getStats(newInst);

    logOperation("add", `Agregado: ${name} (${id})`);
    showToast(`🎸 "${name}" agregado al inventario`);
    e.target.reset();
    renderAll();
  });
};

// ── Delegación de eventos en la lista ────────────────────────
const initListEvents = () => {
  document.getElementById("inventory-list").addEventListener("click", ({ target }) => {
    const btn = target.closest("[data-id]");
    if (!btn) return;
    const id   = btn.dataset.id;
    const inst = getInstrument(id);
    if (!inst) return;

    if (btn.classList.contains("btn-toggle-display")) {
      if (isOnDisplay(inst)) {
        removeFromDisplay(inst);
        logOperation("display", `${inst.name} retirado de vitrina`);
        showToast(`⬜ "${inst.name}" fuera de vitrina`);
      } else {
        putOnDisplay(inst);
        logOperation("display", `${inst.name} puesto en vitrina`);
        showToast(`🖼 "${inst.name}" en vitrina`);
      }
      renderAll();

    } else if (btn.classList.contains("btn-remove")) {
      if (confirm(`¿Eliminar "${inst.name}"?`)) {
        removeFromDisplay(inst);          // limpia WeakSet
        invalidateCache(inst);            // limpia WeakMap
        categoryMap.get(inst.category)?.delete(inst);
        removeInstrument(id);
        logOperation("remove", `Eliminado: ${inst.name} (${id})`);
        showToast(`🗑️ "${inst.name}" eliminado`);
        renderAll();
      }
    }
  });
};

// ── Botón: invalidar todos los cachés ────────────────────────
const initCacheButton = () => {
  document.getElementById("btn-invalidate-cache")?.addEventListener("click", () => {
    getAllInstruments().forEach(invalidateCache);
    logOperation("cache", "Caché de WeakMap invalidado para todos los instrumentos");
    showToast("🗑️ Caché invalidado — se recalculará al renderizar");
    renderCacheLog(); // vuelve a calcular
    renderLog();
  });
};

// ── Tema ─────────────────────────────────────────────────────
const initTheme = () => {
  let theme = localStorage.getItem("theme") ?? "dark";
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("btn-theme").textContent = theme === "dark" ? "🌙" : "☀️";
  document.getElementById("btn-theme").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("btn-theme").textContent = theme === "dark" ? "🌙" : "☀️";
    localStorage.setItem("theme", theme);
  });
};

// ── Render general ────────────────────────────────────────────
const renderAll = () => {
  renderInventory();
  renderSetOps();
  renderDisplayState();
  renderCacheLog();
  renderCategoryMap();
  renderLog();
};

// ── Bootstrap ─────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initForm();
  initListEvents();
  initCacheButton();
  renderAll();

  // Log en consola
  console.log("🎸 Sistema de Gestión — Semana 7: Sets y Maps");
  console.log("📦 Map inventario:", inventory.size, "instrumentos");
  console.log("🗂  Set categorías:", [...categories]);
  console.log("🏷  Set marcas:", [...brands]);
  console.log("🖼  WeakSet vitrina: (no iterable — verificar con isOnDisplay())");
  console.log("⚡ WeakMap caché: (no iterable — verificar con getStats())");
  console.log("🔧 Object.fromEntries(categoryMap):", categoriesToObject());
  console.log("🔢 Symbol clave caché:", CACHE_KEY.toString());

  // Demo operaciones de Sets en consola
  console.log("\n─── Operaciones de Sets ───");
  console.log("Unión marcas (cuerdas ∪ teclados):", [...union(stringBrands, keyboardBrands)]);
  console.log("Intersección:", [...intersection(stringBrands, keyboardBrands)]);
  console.log("Diferencia (cuerdas − teclados):", [...difference(stringBrands, keyboardBrands)]);
  console.log("¿Yamaha en cuerdas?", isSubset(new Set(["Yamaha"]), brands));
});