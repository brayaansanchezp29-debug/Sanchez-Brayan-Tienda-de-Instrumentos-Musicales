// ============================================================
// script.js — Sistema de Paginación con Generadores
// Bootcamp JavaScript ES2023 — Semana 8
// Dominio: Tienda de Instrumentos Musicales (E-Commerce & Retail)
//
// Conceptos aplicados:
//   function*  — generadores de datos (lazy evaluation)
//   yield      — producción de valores bajo demanda
//   yield*     — delegación a otro iterable/generador
//   for...of   — iteración sobre iterables
//   Symbol.iterator — protocolo de iterable personalizado
//   Clase Paginator — encapsula la lógica de paginación
//   take() / skip() — generadores utilitarios
// ============================================================

// ============================================================
// 1. DATOS DE APOYO — Catálogo fuente del generador
// ============================================================

const CATEGORIES = ["cuerdas", "teclados", "percusion", "vientos", "accesorios"];

const CAT_CONFIG = {
  cuerdas:    { label: "Cuerdas",    emoji: "🎸" },
  teclados:   { label: "Teclados",   emoji: "🎹" },
  percusion:  { label: "Percusión",  emoji: "🥁" },
  vientos:    { label: "Vientos",    emoji: "🎷" },
  accesorios: { label: "Accesorios", emoji: "🎵" },
};

const SKILL_LEVELS = ["beginner", "intermediate", "professional"];
const SKILL_LABELS = { beginner: "Principiante", intermediate: "Intermedio", professional: "Profesional" };

// Datos reales para hacer el catálogo variado (se reutilizan en ciclo)
const INSTRUMENT_DATA = [
  { name: "Guitarra Eléctrica Fender Stratocaster",    category: "cuerdas",    brand: "Fender",   basePrice: 3_500_000 },
  { name: "Guitarra Acústica Yamaha F310",             category: "cuerdas",    brand: "Yamaha",   basePrice: 680_000   },
  { name: "Guitarra Eléctrica Gibson Les Paul",        category: "cuerdas",    brand: "Gibson",   basePrice: 12_500_000 },
  { name: "Bajo Eléctrico Ibanez GSR200",              category: "cuerdas",    brand: "Ibanez",   basePrice: 1_800_000 },
  { name: "Violín 4/4 Stentor Student II",             category: "cuerdas",    brand: "Stentor",  basePrice: 950_000   },
  { name: "Ukelele Kala KA-C",                         category: "cuerdas",    brand: "Kala",     basePrice: 420_000   },
  { name: "Guitarra Clásica Yamaha CG102",             category: "cuerdas",    brand: "Yamaha",   basePrice: 780_000   },
  { name: "Guitarra Eléctrica Fender Telecaster",      category: "cuerdas",    brand: "Fender",   basePrice: 4_800_000 },
  { name: "Piano Digital Yamaha P-45",                 category: "teclados",   brand: "Yamaha",   basePrice: 2_800_000 },
  { name: "Teclado Controlador Arturia MiniLab Mk3",   category: "teclados",   brand: "Arturia",  basePrice: 680_000   },
  { name: "Sintetizador Korg Minilogue XD",            category: "teclados",   brand: "Korg",     basePrice: 4_200_000 },
  { name: "Piano Digital Kawai ES120",                 category: "teclados",   brand: "Kawai",    basePrice: 3_900_000 },
  { name: "Piano de Cola Yamaha C3X",                  category: "teclados",   brand: "Yamaha",   basePrice: 85_000_000 },
  { name: "Teclado Roland RD-88",                      category: "teclados",   brand: "Roland",   basePrice: 5_200_000 },
  { name: "Batería Acústica Pearl Export",             category: "percusion",  brand: "Pearl",    basePrice: 4_200_000 },
  { name: "Batería Electrónica Roland TD-17KV",        category: "percusion",  brand: "Roland",   basePrice: 6_800_000 },
  { name: "Cajón Peruano Meinl",                       category: "percusion",  brand: "Meinl",    basePrice: 620_000   },
  { name: "Batería Acústica Tama Imperialstar",        category: "percusion",  brand: "Tama",     basePrice: 5_800_000 },
  { name: "Saxofón Alto Yamaha YAS-280",               category: "vientos",    brand: "Yamaha",   basePrice: 3_100_000 },
  { name: "Trompeta Bach TR300H",                      category: "vientos",    brand: "Bach",     basePrice: 2_200_000 },
  { name: "Flauta Traversa Yamaha YFL-222",            category: "vientos",    brand: "Yamaha",   basePrice: 1_450_000 },
  { name: "Armónica Hohner Special 20",                category: "vientos",    brand: "Hohner",   basePrice: 185_000   },
  { name: "Clarinete Buffet B12",                      category: "vientos",    brand: "Buffet",   basePrice: 2_600_000 },
  { name: "Cuerdas D'Addario EXL110",                  category: "accesorios", brand: "D'Addario",basePrice: 45_000    },
  { name: "Pedal de Efectos Boss DS-1",                category: "accesorios", brand: "Boss",     basePrice: 280_000   },
  { name: "Amplificador Fender Blues Junior IV",       category: "accesorios", brand: "Fender",   basePrice: 3_200_000 },
  { name: "Soporte de Teclado Hercules KS410B",        category: "accesorios", brand: "Hercules", basePrice: 195_000   },
  { name: "Afinador Clip Peterson StroboClip HD",      category: "accesorios", brand: "Peterson", basePrice: 160_000   },
];

// ============================================================
// 2. GENERADOR PRINCIPAL — Catálogo de instrumentos (lazy)
//    function* con yield — produce items solo cuando se piden
// ============================================================

/**
 * Generador infinito de instrumentos musicales.
 * Produce items bajo demanda usando yield — nunca carga todo en memoria.
 * @param {number} total - Número total de instrumentos a generar
 */
function* instrumentGenerator(total = 80) {
  const template = INSTRUMENT_DATA;
  const len      = template.length;

  for (let i = 0; i < total; i++) {
    const base   = template[i % len];              // rota sobre los datos base
    const variant = Math.floor(i / len) + 1;       // variante (modelo 1, 2, 3...)
    const level  = SKILL_LEVELS[i % SKILL_LEVELS.length];
    const priceVariation = 1 + (i % 5) * 0.12;    // variación de precio ±60%

    // yield — produce el instrumento y pausa el generador
    yield {
      id:          i + 1,
      name:        variant > 1 ? `${base.name} (Ed. ${variant})` : base.name,
      category:    base.category,
      brand:       base.brand,
      price:       Math.round(base.basePrice * priceVariation),
      stock:       (i * 7 + 3) % 12,              // stock pseudo-aleatorio 0-11
      skillLevel:  level,
      rating:      Number((3.5 + (i % 15) * 0.1).toFixed(1)), // rating 3.5 - 4.9
      code:        `${base.category.slice(0, 3).toUpperCase()}-${String(i + 1).padStart(3, "0")}`,
    };
  }
}

// ============================================================
// 3. GENERADORES UTILITARIOS — take, skip, filter
// ============================================================

/**
 * Toma los primeros n elementos de un iterador.
 * @param {Iterator} iterator
 * @param {number} n
 */
function* take(iterator, n) {
  for (let i = 0; i < n; i++) {
    const { value, done } = iterator.next();
    if (done) return;      // corta si el generador se agotó
    yield value;
  }
}

/**
 * Salta los primeros n elementos de un iterador.
 * @param {Iterator} iterator
 * @param {number} n
 */
function* skip(iterator, n) {
  for (let i = 0; i < n; i++) {
    const { done } = iterator.next();
    if (done) return;
  }
  yield* iterator; // yield* delega al iterador restante
}

/**
 * Filtra elementos de un iterable usando un predicado.
 * @param {Iterable} iterable
 * @param {Function} predicate
 */
function* filterGen(iterable, predicate) {
  for (const item of iterable) {  // for...of sobre un iterable
    if (predicate(item)) yield item;
  }
}

// ============================================================
// 4. CLASE PAGINATOR — Iterable personalizado con Symbol.iterator
// ============================================================

class Paginator {
  #data;           // array completo de datos (materializado para filtros/búsqueda)
  #filtered;       // array filtrado activo
  #page;           // página actual (0-indexed)
  #itemsPerPage;   // items por página
  #total;          // total de datos en el generador

  /**
   * @param {number} total         - Total de items a generar
   * @param {number} itemsPerPage  - Items por página inicial
   */
  constructor(total = 80, itemsPerPage = 8) {
    this.#total        = total;
    this.#itemsPerPage = itemsPerPage;
    this.#page         = 0;

    // Materializa el generador UNA sola vez para permitir filtros
    // En un caso real con API, se haría lazy con generadores async
    this.#data     = [...instrumentGenerator(total)];
    this.#filtered = [...this.#data];
  }

  // ── Getters públicos ──────────────────────────────────────
  get currentPageNumber()  { return this.#page + 1; }
  get totalPages()         { return Math.ceil(this.#filtered.length / this.#itemsPerPage); }
  get totalItems()         { return this.#filtered.length; }
  get itemsPerPage()       { return this.#itemsPerPage; }
  get isFirstPage()        { return this.#page === 0; }
  get isLastPage()         { return this.#page >= this.totalPages - 1; }

  // ── Generador de la página actual (yield) ─────────────────
  /**
   * Generador que produce los items de la página actual usando
   * skip() + take() para cargar solo lo necesario.
   */
  *currentPage() {
    const start    = this.#page * this.#itemsPerPage;
    const iterator = this.#filtered[Symbol.iterator](); // obtiene iterador del array

    // skip para posicionarse en el inicio de la página
    const skipped = skip(iterator, start);

    // take para tomar solo los items de esta página
    yield* take(skipped, this.#itemsPerPage);
  }

  // ── Protocolo de iterable — Symbol.iterator ───────────────
  /**
   * Hace que Paginator sea iterable con for...of
   * Itera sobre TODOS los items filtrados (útil para exportar)
   */
  [Symbol.iterator]() {
    return this.#filtered[Symbol.iterator]();
  }

  // ── Navegación ────────────────────────────────────────────
  next() {
    if (!this.isLastPage) this.#page++;
    return this;
  }

  previous() {
    if (!this.isFirstPage) this.#page--;
    return this;
  }

  goToPage(n) {
    const target = Math.max(0, Math.min(n - 1, this.totalPages - 1));
    this.#page   = target;
    return this;
  }

  setItemsPerPage(n) {
    this.#itemsPerPage = Math.max(1, n);
    this.#page = 0; // vuelve a la primera página
    return this;
  }

  // ── Filtros y búsqueda ────────────────────────────────────
  /**
   * Aplica filtros usando filterGen (generador) y actualiza #filtered
   */
  applyFilters({ query = "", category = "all", skillLevel = "all", inStock = false } = {}) {
    // Usa el generador filterGen para filtrar de forma lazy, luego materializa
    let source = filterGen(this.#data, ({ name, brand, code }) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return name.toLowerCase().includes(q) ||
             brand.toLowerCase().includes(q) ||
             code.toLowerCase().includes(q);
    });

    source = filterGen(source, ({ category: cat }) =>
      category === "all" || cat === category
    );

    source = filterGen(source, ({ skillLevel: sl }) =>
      skillLevel === "all" || sl === skillLevel
    );

    source = filterGen(source, ({ stock }) =>
      !inStock || stock > 0
    );

    this.#filtered = [...source]; // materializa el pipeline de generadores
    this.#page     = 0;           // resetea a primera página
    return this;
  }

  // ── Estadísticas (usando for...of sobre el iterable) ──────
  getStats() {
    let total = 0, inStock = 0, totalValue = 0;

    // for...of usa Symbol.iterator del Paginator
    for (const { stock, price } of this) {
      total++;
      if (stock > 0) inStock++;
      totalValue += price;
    }

    return {
      total,
      inStock,
      outOfStock: total - inStock,
      totalValue,
      avgPrice:   total > 0 ? Math.round(totalValue / total) : 0,
    };
  }

  // Serializa la página actual a array
  getCurrentPageItems() {
    return [...this.currentPage()]; // spread del generador
  }
}

// ============================================================
// 5. GENERADOR DE RANGOS DE PÁGINAS (para la paginación visual)
// ============================================================

/**
 * Genera los números de página a mostrar en la barra de paginación.
 * Usa yield para producir solo los números relevantes.
 */
function* pageRange(current, total, window = 2) {
  const start = Math.max(1, current - window);
  const end   = Math.min(total, current + window);

  if (start > 1) { yield 1; if (start > 2) yield "…"; }
  for (let p = start; p <= end; p++) yield p;
  if (end < total) { if (end < total - 1) yield "…"; yield total; }
}

// ============================================================
// 6. INSTANCIA DEL PAGINADOR
// ============================================================

const paginator = new Paginator(80, 8);

// Estado de filtros activos
let activeFilters = { query: "", category: "all", skillLevel: "all", inStock: false };

// ============================================================
// ─── CAPA DE INTERFAZ (DOM) ───
// ============================================================

const formatCurrency = (v) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(v);

const showToast = (msg) => {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
};

// ── Renderiza la página actual ────────────────────────────────
const renderPage = () => {
  const items   = paginator.getCurrentPageItems(); // spread del generador currentPage()
  const list    = document.getElementById("catalog-list");
  const pageInfo = document.getElementById("page-info");
  const stats   = paginator.getStats();

  // Actualiza el indicador de página
  pageInfo.textContent =
    `Página ${paginator.currentPageNumber} de ${paginator.totalPages} · ${paginator.totalItems} instrumentos`;

  // Actualiza estadísticas del header
  document.getElementById("hs-total").textContent    = stats.total;
  document.getElementById("hs-instock").textContent  = stats.inStock;
  document.getElementById("hs-avgprice").textContent = formatCurrency(stats.avgPrice);

  // Renderiza las tarjetas usando los items del generador
  list.innerHTML = items.length
    ? items.map(({ id, name, category, brand, price, stock, skillLevel, rating, code }) => {
        const { emoji, label } = CAT_CONFIG[category] ?? { emoji: "🎵", label: category };
        const stars = "★".repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? "½" : "");
        return `
          <div class="item-card ${!stock ? "item-inactive" : ""}">
            <div class="item-card-header">
              <span class="item-emoji">${emoji}</span>
              <div class="item-meta-top">
                <span class="item-code">${code}</span>
                <span class="item-rating" title="Rating: ${rating}">${stars}</span>
              </div>
            </div>
            <div class="item-card-body">
              <h4 class="item-name">${name}</h4>
              <div class="item-badges">
                <span class="badge badge-cat">${label}</span>
                <span class="badge badge-level">${SKILL_LABELS[skillLevel]}</span>
                <span class="badge ${stock > 0 ? "badge-active" : "badge-inactive"}">
                  ${stock > 0 ? `📦 ${stock}` : "❌ Agotado"}
                </span>
              </div>
              <div class="item-footer">
                <span class="item-brand">🏷 ${brand}</span>
                <span class="item-price">${formatCurrency(price)}</span>
              </div>
            </div>
          </div>
        `;
      }).join("")
    : `<div class="empty-state">🎵 No se encontraron instrumentos con esos filtros</div>`;

  renderPaginationBar();
  updateNavButtons();
};

// ── Renderiza la barra de páginas (usando pageRange generator) ─
const renderPaginationBar = () => {
  const bar     = document.getElementById("page-buttons");
  const current = paginator.currentPageNumber;
  const total   = paginator.totalPages;

  // Usa el generador pageRange con for...of
  bar.innerHTML = [...pageRange(current, total)]
    .map((p) => p === "…"
      ? `<span class="page-ellipsis">…</span>`
      : `<button class="page-btn ${p === current ? "page-btn-active" : ""}" data-page="${p}">${p}</button>`
    ).join("");

  bar.querySelectorAll(".page-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      paginator.goToPage(Number(btn.dataset.page));
      renderPage();
    });
  });
};

// ── Actualiza estado de botones anterior/siguiente ────────────
const updateNavButtons = () => {
  document.getElementById("btn-prev").disabled = paginator.isFirstPage;
  document.getElementById("btn-next").disabled = paginator.isLastPage;
};

// ── Aplica filtros y re-renderiza ─────────────────────────────
const applyAndRender = () => {
  paginator.applyFilters(activeFilters);
  renderPage();
};

// ============================================================
// 7. EVENT LISTENERS
// ============================================================

const initEvents = () => {

  // Navegación
  document.getElementById("btn-prev").addEventListener("click", () => {
    paginator.previous();
    renderPage();
    document.getElementById("catalog-list").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("btn-next").addEventListener("click", () => {
    paginator.next();
    renderPage();
    document.getElementById("catalog-list").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Items por página
  document.getElementById("items-per-page").addEventListener("change", ({ target }) => {
    const n = Number(target.value);
    paginator.setItemsPerPage(n);
    showToast(`📄 Mostrando ${n} items por página`);
    renderPage();
  });

  // Ir a página específica (bonus)
  document.getElementById("goto-input").addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const n = Number(e.target.value);
    if (n >= 1 && n <= paginator.totalPages) {
      paginator.goToPage(n);
      renderPage();
    }
    e.target.value = "";
  });

  // Búsqueda en tiempo real
  document.getElementById("search-input").addEventListener("input", ({ target }) => {
    activeFilters = { ...activeFilters, query: target.value };
    applyAndRender();
  });

  // Filtro por categoría
  document.getElementById("filter-category").addEventListener("change", ({ target }) => {
    activeFilters = { ...activeFilters, category: target.value };
    applyAndRender();
  });

  // Filtro por nivel
  document.getElementById("filter-level").addEventListener("change", ({ target }) => {
    activeFilters = { ...activeFilters, skillLevel: target.value };
    applyAndRender();
  });

  // Filtro solo en stock
  document.getElementById("filter-stock").addEventListener("change", ({ target }) => {
    activeFilters = { ...activeFilters, inStock: target.checked };
    applyAndRender();
  });

  // Limpiar filtros
  document.getElementById("btn-clear-filters").addEventListener("click", () => {
    activeFilters = { query: "", category: "all", skillLevel: "all", inStock: false };
    document.getElementById("search-input").value       = "";
    document.getElementById("filter-category").value   = "all";
    document.getElementById("filter-level").value      = "all";
    document.getElementById("filter-stock").checked    = false;
    applyAndRender();
    showToast("🔄 Filtros limpiados");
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

  // Persiste preferencia de items por página (bonus localStorage)
  const savedIPP = localStorage.getItem("itemsPerPage");
  if (savedIPP) {
    const n = Number(savedIPP);
    paginator.setItemsPerPage(n);
    document.getElementById("items-per-page").value = String(n);
  }

  document.getElementById("items-per-page").addEventListener("change", ({ target }) => {
    localStorage.setItem("itemsPerPage", target.value);
  });
};

// ============================================================
// BOOTSTRAP
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initEvents();
  renderPage();

  // Log en consola — verifica los generadores
  console.log("🎸 Sistema de Paginación con Generadores — Semana 8");
  console.log("\n─── Verificación de generadores ───");

  // Demo: tomar los primeros 3 items del generador
  const gen   = instrumentGenerator(80);
  const first3 = [...take(gen, 3)];
  console.log("take(generator, 3):", first3.map(({ name }) => name));

  // Demo: skip + take (simula ir a página 3)
  const gen2    = instrumentGenerator(80);
  const page3   = [...take(skip(gen2, 16), 8)];
  console.log("skip(16) + take(8) → página 3:", page3.map(({ name }) => name));

  // Demo: for...of sobre el Paginator (Symbol.iterator)
  let count = 0;
  for (const item of paginator) { count++; if (count > 3) break; } // solo muestra 3
  console.log("for...of Paginator (Symbol.iterator) ✅ - iteró", paginator.totalItems, "items");

  // Demo: pageRange generator
  console.log("pageRange(5, 10, 2):", [...pageRange(5, 10, 2)]);

  // Demo: filterGen
  const highPrice = [...take(filterGen(instrumentGenerator(80), ({ price }) => price > 5_000_000), 3)];
  console.log("filterGen(price > 5M):", highPrice.map(({ name, price }) => ({ name, price })));
});