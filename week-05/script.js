// ============================================================
// script.js — Panel de Análisis de Datos
// Bootcamp JavaScript ES2023 — Semana 5
// Dominio: Tienda de Instrumentos Musicales (E-Commerce & Retail)
//
// Métodos cubiertos:
//   flat(), flatMap(), Array.from(), toSorted(), toReversed(),
//   with(), findLast(), findLastIndex(), encadenamiento avanzado,
//   reduce() para agregaciones complejas
// ============================================================

import { salesData, CATEGORY_LABELS, SELLERS, BRANCHES } from "./data.js";

// ============================================================
// UTILIDADES
// ============================================================

// Formatea precio en pesos colombianos
const formatCurrency = (value) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(value);

// Calcula el valor neto de un instrumento (precio * qty * (1 - descuento))
const getNetValue = ({ price, qty, discount = 0 }) =>
  price * qty * (1 - discount / 100);

// Extrae el mes en formato "YYYY-MM" de una fecha ISO
const getYearMonth = (dateStr) => dateStr.slice(0, 7);

// ============================================================
// 1. flatMap() — Aplanar todos los instrumentos de todas las ventas
//    Incluye metadata de la venta en cada instrumento
// ============================================================
const getAllInstruments = (records = salesData) =>
  records.flatMap(({ id, date, seller, branch, instruments }) =>
    instruments.map((inst) => ({
      ...inst,
      saleId:  id,
      date,
      seller,
      branch,
      netValue: getNetValue(inst),    // valor neto calculado
    }))
  );

// ============================================================
// 2. map() + reduce() — Total vendido por cada venta
// ============================================================
const getSaleTotals = (records = salesData) =>
  records.map(({ id, date, seller, branch, instruments, status }) => {
    const total = instruments.reduce((sum, inst) => sum + getNetValue(inst), 0);
    const itemCount = instruments.reduce((sum, { qty }) => sum + qty, 0);
    return { id, date, seller, branch, total, itemCount, status };
  });

// ============================================================
// 3. toSorted() ES2023 — Top N instrumentos por valor neto (inmutable)
// ============================================================
const getTopInstruments = (n = 10, records = salesData) =>
  getAllInstruments(records)
    .toSorted((a, b) => b.netValue - a.netValue) // toSorted: NO muta el array original
    .slice(0, n);

// ============================================================
// 4. reduce() — Agrupar instrumentos por categoría
// ============================================================
const groupByCategory = (instruments) =>
  instruments.reduce((acc, inst) => {
    const { category } = inst;
    acc[category] = acc[category] ?? [];
    acc[category].push(inst);
    return acc;
  }, {});

// ============================================================
// 5. flatMap() + reduce() — Estadísticas por sucursal
// ============================================================
const getStatsByBranch = (records = salesData) =>
  BRANCHES.reduce((acc, branch) => {
    // flatMap para obtener todos los instrumentos de esa sucursal
    const branchInstruments = records
      .filter(({ branch: b }) => b === branch)
      .flatMap(({ instruments }) => instruments);

    const revenue     = branchInstruments.reduce((sum, i) => sum + getNetValue(i), 0);
    const itemCount   = branchInstruments.reduce((sum, { qty }) => sum + qty, 0);
    const salesCount  = records.filter(({ branch: b }) => b === branch).length;

    return { ...acc, [branch]: { branch, revenue, itemCount, salesCount } };
  }, {});

// ============================================================
// 6. flatMap() + toSorted() — Ranking de instrumentos por categoría
// ============================================================
const getRankingByCategory = (records = salesData) => {
  const allInst   = getAllInstruments(records);
  const grouped   = groupByCategory(allInst);

  // Para cada categoría, ordena por netValue usando toSorted (inmutable)
  return Object.entries(grouped).reduce((acc, [cat, items]) => {
    acc[cat] = items.toSorted((a, b) => b.netValue - a.netValue);
    return acc;
  }, {});
};

// ============================================================
// 7. filter() + encadenamiento — Filtrar ventas por rango de fechas
// ============================================================
const filterByDateRange = (startDate, endDate, records = salesData) =>
  records
    .filter(({ date }) => date >= startDate && date <= endDate)
    .toSorted(({ date: a }, { date: b }) => a.localeCompare(b)); // toSorted inmutable

// ============================================================
// 8. reduce() — Estadísticas generales del dataset
// ============================================================
const getGeneralStats = (records = salesData) => {
  const allInstruments = getAllInstruments(records);
  const saleTotals     = getSaleTotals(records);

  // reduce para calcular todas las métricas en una sola pasada
  const stats = allInstruments.reduce(
    (acc, { netValue, category }) => ({
      totalRevenue:  acc.totalRevenue + netValue,
      totalItems:    acc.totalItems + 1,
      maxSale:       Math.max(acc.maxSale, netValue),
      minSale:       Math.min(acc.minSale, netValue),
      byCategory:    {
        ...acc.byCategory,
        [category]: (acc.byCategory[category] ?? 0) + netValue,
      },
    }),
    { totalRevenue: 0, totalItems: 0, maxSale: 0, minSale: Infinity, byCategory: {} }
  );

  return {
    ...stats,
    totalSales: records.length,
    avgSaleValue: saleTotals.reduce((s, { total }) => s + total, 0) / saleTotals.length,
    avgItemsPerSale: stats.totalItems / records.length,
    completedSales: records.filter(({ status }) => status === "completed").length,
  };
};

// ============================================================
// 9. Array.from() + reduce() — Tendencia mensual de ventas
// ============================================================
const getMonthlyTrend = (records = salesData) => {
  // Obtiene meses únicos ordenados usando Array.from + Set
  const months = Array.from(
    new Set(records.map(({ date }) => getYearMonth(date)))
  ).toSorted(); // toSorted inmutable

  // Para cada mes, calcula revenue usando filter + flatMap + reduce
  return months.map((month) => {
    const monthSales = records.filter(({ date }) => getYearMonth(date) === month);
    const revenue = monthSales
      .flatMap(({ instruments }) => instruments)
      .reduce((sum, inst) => sum + getNetValue(inst), 0);
    const salesCount = monthSales.length;
    return { month, revenue, salesCount };
  });
};

// ============================================================
// 10. findLast() ES2023 — Última venta que cumple condición
// ============================================================
const getLastHighValueSale = (threshold = 5_000_000) =>
  salesData.findLast(({ instruments }) =>
    instruments.reduce((sum, i) => sum + getNetValue(i), 0) >= threshold
  ) ?? null;

// findLastIndex() ES2023 — Índice de la última venta completada
const getLastCompletedIndex = () =>
  salesData.findLastIndex(({ status }) => status === "completed");

// ============================================================
// 11. with() ES2023 — Actualizar una venta sin mutar el array
// ============================================================
const markSaleAsPriority = (index) => {
  if (index < 0 || index >= salesData.length) return salesData;
  // with() crea un nuevo array con el elemento en `index` reemplazado
  return salesData.with(index, { ...salesData[index], status: "priority" });
};

// ============================================================
// 12. toReversed() ES2023 — Ventas en orden cronológico inverso
// ============================================================
const getSalesReversed = () => salesData.toReversed(); // NO muta salesData original

// ============================================================
// 13. Array.from() — Generar rangos y arrays desde iterables
// ============================================================

// Genera array de los últimos N meses activos
const getLastNMonths = (n = 6) => {
  const trend = getMonthlyTrend();
  return Array.from({ length: Math.min(n, trend.length) }, (_, i) => trend[trend.length - n + i]);
};

// Obtiene categorías únicas del dataset usando Array.from + Set
const getUniqueCategories = () =>
  Array.from(new Set(getAllInstruments().map(({ category }) => category)));

// Obtiene marcas únicas del dataset
const getUniqueBrands = () =>
  Array.from(new Set(getAllInstruments().map(({ brand }) => brand))).toSorted();

// ============================================================
// PIPELINE COMPLEJO — Encadenamiento avanzado
// Instrumentos de ventas completadas, precio > umbral, top 5 por marca
// ============================================================
const getTopCompletedByBrand = (priceThreshold = 1_000_000) =>
  salesData
    .filter(({ status }) => status === "completed")          // solo ventas completadas
    .flatMap(({ instruments, seller }) =>                     // aplana con metadata
      instruments.map((i) => ({ ...i, seller }))
    )
    .filter(({ price }) => price >= priceThreshold)          // filtra por precio
    .toSorted((a, b) => b.price - a.price)                   // toSorted inmutable
    .slice(0, 5);                                             // top 5

// ============================================================
// ─── CAPA DE INTERFAZ (DOM) ───
// ============================================================

// Formateador de mes legible
const formatMonth = (ym) => {
  const [year, month] = ym.split("-");
  const names = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
  return `${names[Number(month) - 1]} ${year}`;
};

// ── Renderiza las estadísticas generales ─────────────────────
const renderGeneralStats = () => {
  const stats = getGeneralStats();
  const { totalRevenue, totalSales, completedSales, avgSaleValue, totalItems, maxSale } = stats;

  document.getElementById("stats-grid").innerHTML = [
    { icon: "💰", value: formatCurrency(totalRevenue), label: "Revenue Total" },
    { icon: "🛒", value: totalSales,                   label: "Ventas Totales" },
    { icon: "✅", value: completedSales,                label: "Completadas" },
    { icon: "📦", value: totalItems,                    label: "Items Vendidos" },
    { icon: "📊", value: formatCurrency(Math.round(avgSaleValue)), label: "Ticket Promedio" },
    { icon: "🏆", value: formatCurrency(maxSale),       label: "Venta Máxima" },
  ].map(({ icon, value, label }) => `
    <div class="stat-card">
      <span class="stat-icon">${icon}</span>
      <span class="stat-value">${value}</span>
      <span class="stat-label">${label}</span>
    </div>
  `).join("");
};

// ── Renderiza top instrumentos ────────────────────────────────
const renderTopInstruments = () => {
  const top = getTopInstruments(8);

  document.getElementById("top-table").innerHTML = `
    <table class="data-table">
      <thead><tr>
        <th>#</th><th>Instrumento</th><th>Categoría</th>
        <th>Marca</th><th>Valor Neto</th><th>Sucursal</th>
      </tr></thead>
      <tbody>
        ${top.map(({ name, category, brand, netValue, branch }, i) => {
          const { label, emoji } = CATEGORY_LABELS[category] ?? { label: category, emoji: "🎵" };
          return `
            <tr>
              <td><span class="rank">${i + 1}</span></td>
              <td>${name}</td>
              <td><span class="badge badge-cat">${emoji} ${label}</span></td>
              <td>${brand}</td>
              <td class="value-col">${formatCurrency(netValue)}</td>
              <td>${branch}</td>
            </tr>
          `;
        }).join("")}
      </tbody>
    </table>
  `;
};

// ── Renderiza estadísticas por sucursal ───────────────────────
const renderBranchStats = () => {
  const stats = getStatsByBranch();

  document.getElementById("branch-grid").innerHTML = Object.values(stats)
    .toSorted((a, b) => b.revenue - a.revenue) // toSorted inmutable
    .map(({ branch, revenue, itemCount, salesCount }) => `
      <div class="stat-card">
        <span class="stat-icon">🏪</span>
        <span class="stat-value">${branch}</span>
        <span class="stat-label">${formatCurrency(revenue)}</span>
        <span class="stat-sublabel">${salesCount} ventas · ${itemCount} items</span>
      </div>
    `).join("");
};

// ── Renderiza tendencia mensual ───────────────────────────────
const renderMonthlyTrend = () => {
  const trend   = getMonthlyTrend();
  const maxRev  = Math.max(...trend.map(({ revenue }) => revenue));

  document.getElementById("trend-chart").innerHTML = `
    <div class="bar-chart">
      ${trend.map(({ month, revenue, salesCount }) => {
        const pct = maxRev > 0 ? (revenue / maxRev) * 100 : 0;
        return `
          <div class="bar-item" title="${formatCurrency(revenue)}">
            <div class="bar-fill" style="height:${pct.toFixed(1)}%"></div>
            <span class="bar-label">${formatMonth(month)}</span>
            <span class="bar-value">${salesCount}v</span>
          </div>
        `;
      }).join("")}
    </div>
  `;
};

// ── Renderiza findLast / findLastIndex ────────────────────────
const renderFindLast = () => {
  const lastHighSale = getLastHighValueSale(5_000_000);
  const lastIdx      = getLastCompletedIndex();

  // Calcula el total de la venta más reciente de alto valor
  const saleTotal = lastHighSale
    ? lastHighSale.instruments.reduce((s, i) => s + getNetValue(i), 0)
    : 0;

  document.getElementById("findlast-section").innerHTML = `
    <div class="findlast-cards">
      <div class="stat-card">
        <span class="stat-icon">🔍</span>
        <span class="stat-value">${lastHighSale?.id ?? "—"}</span>
        <span class="stat-label">Última venta ≥ $5M</span>
        <span class="stat-sublabel">${lastHighSale ? `${lastHighSale.date} · ${formatCurrency(saleTotal)}` : "No encontrada"}</span>
      </div>
      <div class="stat-card">
        <span class="stat-icon">📍</span>
        <span class="stat-value">Índice ${lastIdx}</span>
        <span class="stat-label">Última completada</span>
        <span class="stat-sublabel">${salesData[lastIdx]?.id ?? "—"} · ${salesData[lastIdx]?.date ?? "—"}</span>
      </div>
    </div>
  `;
};

// ── Renderiza with() y toReversed() ──────────────────────────
const renderImmutableOps = () => {
  // with() — aplica a índice 0 sin mutar
  const withResult   = markSaleAsPriority(0);
  // toReversed() — invierte sin mutar
  const reversed     = getSalesReversed();

  document.getElementById("immutable-section").innerHTML = `
    <div class="immutable-demos">
      <div class="demo-card">
        <h4>🔄 <code>with(0, ...)</code> — Marcar como prioridad</h4>
        <p>Original: <span class="code-tag">${salesData[0].id}</span> status: <span class="badge badge-status">${salesData[0].status}</span></p>
        <p>Con with(): <span class="code-tag">${withResult[0].id}</span> status: <span class="badge badge-priority">priority</span></p>
        <p class="demo-note">✅ salesData[0] sigue siendo <strong>"${salesData[0].status}"</strong> — array original no mutado</p>
      </div>
      <div class="demo-card">
        <h4>↩️ <code>toReversed()</code> — Orden cronológico inverso</h4>
        <p>Primera venta original: <span class="code-tag">${salesData[0].id}</span> (${salesData[0].date})</p>
        <p>Primera venta revertida: <span class="code-tag">${reversed[0].id}</span> (${reversed[0].date})</p>
        <p class="demo-note">✅ salesData[0] sigue siendo <strong>"${salesData[0].id}"</strong> — no mutado</p>
      </div>
    </div>
  `;
};

// ── Renderiza pipeline complejo ───────────────────────────────
const renderPipeline = () => {
  const top = getTopCompletedByBrand();
  document.getElementById("pipeline-section").innerHTML = `
    <p class="pipeline-desc">
      Pipeline: <code>filter(completed) → flatMap(instruments+seller) → filter(price ≥ $1M) → toSorted(price desc) → slice(0,5)</code>
    </p>
    <table class="data-table">
      <thead><tr><th>#</th><th>Instrumento</th><th>Marca</th><th>Precio</th><th>Vendedor</th></tr></thead>
      <tbody>
        ${top.map(({ name, brand, price, seller }, i) => `
          <tr>
            <td><span class="rank">${i + 1}</span></td>
            <td>${name}</td>
            <td>${brand}</td>
            <td class="value-col">${formatCurrency(price)}</td>
            <td>${seller}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
};

// ── Renderiza Array.from() / categorías únicas ────────────────
const renderArrayFrom = () => {
  const categories = getUniqueCategories();
  const brands     = getUniqueBrands();
  const last6      = getLastNMonths(6);

  document.getElementById("arrayfrom-section").innerHTML = `
    <div class="arrayfrom-demos">
      <div class="demo-card">
        <h4>🗂 <code>Array.from(new Set(...))</code> — Categorías únicas</h4>
        <div class="tags-row">
          ${categories.map((cat) => {
            const { label, emoji } = CATEGORY_LABELS[cat] ?? { label: cat, emoji: "🎵" };
            return `<span class="badge badge-cat">${emoji} ${label}</span>`;
          }).join("")}
        </div>
      </div>
      <div class="demo-card">
        <h4>📅 <code>Array.from({ length: 6 }, ...)</code> — Últimos 6 meses</h4>
        <div class="tags-row">
          ${last6.map(({ month, revenue }) =>
            `<span class="badge badge-month">${formatMonth(month)}: ${formatCurrency(revenue)}</span>`
          ).join("")}
        </div>
      </div>
      <div class="demo-card">
        <h4>🏷 Marcas únicas <small>(${brands.length} total)</small></h4>
        <div class="tags-row">
          ${brands.map((b) => `<span class="badge badge-brand">${b}</span>`).join("")}
        </div>
      </div>
    </div>
  `;
};

// ── Filtro por rango de fechas ────────────────────────────────
const renderDateFilter = () => {
  const btnFilter = document.getElementById("btn-date-filter");
  const output    = document.getElementById("date-filter-result");

  btnFilter.addEventListener("click", () => {
    const start = document.getElementById("date-start").value;
    const end   = document.getElementById("date-end").value;
    if (!start || !end) { output.innerHTML = `<p class="demo-note">⚠️ Selecciona ambas fechas.</p>`; return; }

    const filtered  = filterByDateRange(start, end);
    const revenues  = filtered.map(({ instruments }) =>
      instruments.reduce((s, i) => s + getNetValue(i), 0)
    );
    const totalRev  = revenues.reduce((s, v) => s + v, 0);

    output.innerHTML = filtered.length
      ? `
          <p class="demo-note">✅ ${filtered.length} venta(s) entre ${start} y ${end} · Total: ${formatCurrency(totalRev)}</p>
          <table class="data-table">
            <thead><tr><th>ID</th><th>Fecha</th><th>Vendedor</th><th>Sucursal</th><th>Total</th></tr></thead>
            <tbody>
              ${filtered.map(({ id, date, seller, branch }, i) => `
                <tr>
                  <td>${id}</td><td>${date}</td><td>${seller}</td><td>${branch}</td>
                  <td class="value-col">${formatCurrency(revenues[i])}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `
      : `<p class="demo-note">⚠️ No hay ventas en ese rango.</p>`;
  });
};

// ── Tema ──────────────────────────────────────────────────────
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

// ── Bootstrap ─────────────────────────────────────────────────
const bootstrap = () => {
  initTheme();
  renderGeneralStats();
  renderTopInstruments();
  renderBranchStats();
  renderMonthlyTrend();
  renderFindLast();
  renderImmutableOps();
  renderPipeline();
  renderArrayFrom();
  renderDateFilter();

  // Log de verificación en consola
  console.log("🎸 Dashboard cargado — Armonía Music Store · Semana 5");
  console.log("📊 Métodos ES2023 utilizados:");
  console.log("  flatMap()    →", getAllInstruments().length, "instrumentos aplanados");
  console.log("  toSorted()   →", getTopInstruments(3).map(({ name }) => name));
  console.log("  toReversed() →", getSalesReversed()[0].id, "(última venta primero)");
  console.log("  findLast()   →", getLastHighValueSale()?.id ?? "no encontrado");
  console.log("  findLastIndex() →", getLastCompletedIndex());
  console.log("  with()       →", markSaleAsPriority(0)[0].status, "(original:", salesData[0].status, ")");
  console.log("  Array.from() →", getUniqueCategories());
};

document.addEventListener("DOMContentLoaded", bootstrap);