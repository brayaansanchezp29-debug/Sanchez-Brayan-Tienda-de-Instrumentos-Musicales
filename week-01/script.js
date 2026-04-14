// ============================================================
// 🎸 ARMONÍA MUSIC STORE — Ficha de Información Interactiva
// Bootcamp JavaScript ES2023 — Semana 1
// Dominio: Tienda de Instrumentos Musicales (E-Commerce & Retail)
// ============================================================

// ============================================================
// TODO 1: DATOS DEL DOMINIO (const + objeto + destructuring)
// ============================================================

// Objeto principal de la tienda usando const (valor que no cambia)
const storeData = {
  name: "Armonía Music Store",
  description:
    "Tienda especializada en instrumentos musicales para músicos de todos los niveles. Ofrecemos una cuidadosa selección de instrumentos de alta calidad con asesoría personalizada.",
  code: "TIM-001",
  category: "E-Commerce & Retail",
  address: { city: "Bogotá", country: "Colombia", zone: "Chapinero" },
  founded: 2018,
  instruments: [
    { name: "Guitarra Eléctrica Fender Stratocaster", category: "Cuerdas", price: 3_500_000, stock: 5, rating: 4.9 },
    { name: "Piano Digital Yamaha P-45",              category: "Teclados", price: 2_800_000, stock: 3, rating: 4.7 },
    { name: "Batería Acústica Pearl Export",           category: "Percusión", price: 4_200_000, stock: 2, rating: 4.8 },
    { name: "Bajo Eléctrico Ibanez GSR200",           category: "Cuerdas", price: 1_800_000, stock: 7, rating: 4.5 },
    { name: "Saxofón Alto Yamaha YAS-280",            category: "Vientos",  price: 3_100_000, stock: 4, rating: 4.6 },
    { name: "Violín 4/4 Stentor Student II",          category: "Cuerdas",  price: 950_000,   stock: 6, rating: 4.4 },
    { name: "Trompeta Bach TR300H",                   category: "Vientos",  price: 2_200_000, stock: 3, rating: 4.7 },
    { name: "Teclado Controlador Arturia MiniLab",    category: "Teclados", price: 680_000,   stock: 8, rating: 4.3 },
  ],
  stats: {
    totalSales: 1_240,
    rating: 4.8,
    customers: 3_560,
    yearsActive: 7,
  },
};

// ============================================================
// Destructuring del objeto principal
// ============================================================
const { name, description, code, category, address, founded, instruments, stats } = storeData;

// Destructuring anidado de location
const { city, country, zone } = address;

// Destructuring de stats
const { totalSales, rating, customers, yearsActive } = stats;

// ============================================================
// TODO 2: VARIABLES DE ESTADO (let — valores que cambian)
// ============================================================
let isDetailsVisible = false; // controla mostrar/ocultar sección
let currentTheme = "dark";    // controla el tema actual

// ============================================================
// TODO 3: FUNCIONES CON ARROW FUNCTIONS + TEMPLATE LITERALS
// ============================================================

// Formatear precio en pesos colombianos usando template literal
const formatPrice = (price) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(price);

// Renderizar estrellas de rating
const renderStars = (value) => {
  const full = Math.floor(value);
  const half = value % 1 >= 0.5 ? 1 : 0;
  return "★".repeat(full) + (half ? "½" : "") + ` (${value})`;
};

// Renderizar información principal usando template literals
const renderMainInfo = () => {
  document.getElementById("store-code").textContent = `Código: ${code}`;
  document.getElementById("store-name").textContent = name;
  document.getElementById("store-description").textContent = description;

  document.getElementById("store-meta").innerHTML = `
    <span class="meta-tag">📍 ${zone}, ${city}, ${country}</span>
    <span class="meta-tag">🏷️ ${category}</span>
    <span class="meta-tag">📅 Fundada en ${founded}</span>
    <span class="meta-tag">⭐ ${renderStars(rating)}</span>
  `;
};

// Renderizar cada instrumento (arrow function + destructuring de parámetro)
const renderInstrument = ({ name: instrName, category: cat, price, stock, rating: r }) => `
  <div class="instrument-card">
    <div class="instrument-icon">${getCategoryIcon(cat)}</div>
    <div class="instrument-info">
      <p class="instrument-name">${instrName}</p>
      <span class="instrument-category">${cat}</span>
      <p class="instrument-price">${formatPrice(price)}</p>
      <div class="instrument-footer">
        <span class="instrument-stock ${stock === 0 ? "out" : ""}">
          ${stock > 0 ? `Stock: ${stock}` : "Agotado"}
        </span>
        <span class="instrument-rating">★ ${r}</span>
      </div>
    </div>
  </div>
`;

// Icono por categoría usando optional chaining (?.) — ES2023
const getCategoryIcon = (cat) => {
  const icons = {
    Cuerdas: "🎸",
    Teclados: "🎹",
    Percusión: "🥁",
    Vientos: "🎷",
  };
  return icons?.[cat] ?? "🎵"; // nullish coalescing (??) — ES2023
};

// Renderizar grilla de instrumentos
const renderInstruments = () => {
  document.getElementById("instruments-grid").innerHTML =
    instruments.map(renderInstrument).join("");
};

// ============================================================
// TODO 4: ESTADÍSTICAS CON MÉTODOS DE ARRAY
// ============================================================

// Calcular precio promedio con reduce
const avgPrice = instruments.reduce((acc, { price }) => acc + price, 0) / instruments.length;

// Precio máximo con reduce
const maxPrice = instruments.reduce((max, { price }) => (price > max ? price : max), 0);

// Total de unidades en stock con reduce
const totalStock = instruments.reduce((acc, { stock }) => acc + stock, 0);

// Cantidad de categorías únicas con filter + Set
const uniqueCategories = [...new Set(instruments.map(({ category: cat }) => cat))];

// Rating promedio de instrumentos con reduce
const avgRating = (
  instruments.reduce((acc, { rating: r }) => acc + r, 0) / instruments.length
).toFixed(1);

// Renderizar estadísticas usando template literals
const renderStats = () => {
  const statsItems = [
    { label: "Ventas Totales",     value: totalSales.toLocaleString("es-CO"), icon: "🛒" },
    { label: "Clientes",           value: customers.toLocaleString("es-CO"),  icon: "👥" },
    { label: "Años Activos",       value: yearsActive,                         icon: "📅" },
    { label: "Precio Promedio",    value: formatPrice(Math.round(avgPrice)),    icon: "💰" },
    { label: "Producto más caro",  value: formatPrice(maxPrice),                icon: "💎" },
    { label: "Unidades en Stock",  value: totalStock,                           icon: "📦" },
    { label: "Rating Instrumentos",value: `★ ${avgRating}`,                    icon: "⭐" },
    { label: "Categorías",         value: uniqueCategories.length,              icon: "🎵" },
  ];

  document.getElementById("stats-grid").innerHTML = statsItems
    .map(({ label, value, icon }) => `
      <div class="stat-card">
        <span class="stat-icon">${icon}</span>
        <span class="stat-value">${value}</span>
        <span class="stat-label">${label}</span>
      </div>
    `)
    .join("");
};

// Renderizar categorías disponibles
const renderCategories = () => {
  // Agrupar instrumentos por categoría con filter
  document.getElementById("categories-list").innerHTML = uniqueCategories
    .map((cat) => {
      const count = instruments.filter(({ category: c }) => c === cat).length;
      return `
        <div class="category-item">
          <span class="category-icon">${getCategoryIcon(cat)}</span>
          <span class="category-name">${cat}</span>
          <span class="category-count">${count} productos</span>
        </div>
      `;
    })
    .join("");
};

// ============================================================
// TODO 5: TOGGLE TEMA CLARO/OSCURO (let + arrow function)
// ============================================================

const toggleTheme = () => {
  // Cambio de valor con let
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);
  document.getElementById("theme-icon").textContent =
    currentTheme === "dark" ? "🌙" : "☀️";

  // Bonus: guardar preferencia en localStorage
  localStorage.setItem("theme", currentTheme);
  showToast(`Tema cambiado a ${currentTheme === "dark" ? "oscuro 🌙" : "claro ☀️"}`);
};

// ============================================================
// TODO 6: COPIAR INFORMACIÓN AL PORTAPAPELES (template literal)
// ============================================================

const copyTextToClipboard = async (text) => {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "absolute";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.select();

  const successful = document.execCommand("copy");
  document.body.removeChild(textArea);

  return successful ? Promise.resolve() : Promise.reject(new Error("Copy failed"));
};

const copyInfo = () => {
  // Template literal multilínea con toda la información
  const info = `
🎸 ${name}
📋 Código: ${code}
📍 ${zone}, ${city}, ${country}
🏷️ Categoría: ${category}
📅 Fundada: ${founded}
⭐ Rating: ${rating}/5
🛒 Ventas: ${totalSales.toLocaleString("es-CO")}
👥 Clientes: ${customers.toLocaleString("es-CO")}
📦 Instrumentos en catálogo: ${instruments.length}
💰 Precio promedio: ${formatPrice(Math.round(avgPrice))}
  `.trim();

  copyTextToClipboard(info)
    .then(() => showToast("✅ Información copiada al portapapeles"))
    .catch(() => showToast("❌ No se pudo copiar la información"));
};

// ============================================================
// TODO 7: MOSTRAR/OCULTAR SECCIÓN (let + arrow function)
// ============================================================

const toggleDetails = () => {
  // Modificar la variable let
  isDetailsVisible = !isDetailsVisible;

  const section = document.getElementById("section-details");
  const btn = document.getElementById("btn-toggle");

  if (isDetailsVisible) {
    section.classList.remove("hidden");
    btn.textContent = "🙈 Mostrar menos";
  } else {
    section.classList.add("hidden");
    btn.textContent = "👁 Mostrar más";
  }
};

// ============================================================
// TODO 8: TOAST / NOTIFICACIÓN (arrow function)
// ============================================================

const showToast = (message) => {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  // Ocultar después de 2.5 segundos
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
};

const applyTheme = (theme) => {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", currentTheme);
  document.getElementById("theme-icon").textContent =
    currentTheme === "dark" ? "🌙" : "☀️";
};

const initApp = () => {
  const savedTheme = localStorage.getItem("theme");
  const themeToApply = savedTheme === "light" ? "light" : "dark";
  applyTheme(themeToApply);

  renderMainInfo();
  renderInstruments();
  renderStats();
  renderCategories();

  document.getElementById("btn-theme").addEventListener("click", toggleTheme);
  document.getElementById("btn-copy").addEventListener("click", copyInfo);
  document.getElementById("btn-toggle").addEventListener("click", toggleDetails);
};

document.addEventListener("DOMContentLoaded", initApp);
