// ============================================================
// features/reports.js — Módulo de Reportes (Dynamic Import)
// Se carga bajo demanda, NO se importa estáticamente
// Bootcamp JavaScript ES2023 — Semana 4
// ============================================================

import { getStatistics, getTopByPrice, getInstruments } from "../services/index.js";
import { formatCurrency, formatNumber }                  from "../utils/index.js";
import { CATEGORIES, DEMAND_LEVELS, REPORT_CONFIG }      from "../config.js";

// Named export: genera el reporte completo
export const generateReport = (items) => {
  // Destructuring del retorno de getStatistics
  const {
    total, activeCount, inactiveCount,
    inventoryValue, avgPrice, totalStock,
    byCategory, byDemand, lowStockCount,
  } = getStatistics(items);

  // Top por precio — destructuring en el map
  const topItems = getTopByPrice(REPORT_CONFIG.MAX_TOP_ITEMS)
    .map(({ name, brand, price }) => ({ name, brand, price })); // destructuring en iteración

  return {
    generatedAt: new Date().toLocaleString("es-CO"),
    summary: { total, activeCount, inactiveCount, inventoryValue, avgPrice, totalStock, lowStockCount },
    byCategory,
    byDemand,
    topItems,
  };
};

// Named export: renderiza el reporte en HTML
export const renderReport = (report) => {
  // Destructuring del reporte
  const { generatedAt, summary, byCategory, byDemand, topItems } = report;
  const { total, activeCount, inactiveCount, inventoryValue, avgPrice, lowStockCount } = summary;

  // Construye filas de categorías con destructuring en entries
  const categoryRows = Object.entries(byCategory)
    .map(([catId, count]) => {
      const { name, emoji } = Object.values(CATEGORIES).find(({ id }) => id === catId)
        ?? { name: catId, emoji: "🎵" };
      return `<tr><td>${emoji} ${name}</td><td>${count}</td></tr>`;
    }).join("");

  // Construye filas de demanda con destructuring
  const demandRows = Object.entries(byDemand)
    .map(([demId, count]) => {
      const { label, emoji } = Object.values(DEMAND_LEVELS).find(({ id }) => id === demId)
        ?? { label: demId, emoji: "⚡" };
      return `<tr><td>${emoji} ${label}</td><td>${count}</td></tr>`;
    }).join("");

  // Top items con destructuring en map
  const topRows = topItems
    .map(({ name, brand, price }) =>
      `<tr><td>${name}</td><td>${brand}</td><td>${formatCurrency(price)}</td></tr>`
    ).join("");

  return `
    <div class="report">
      <div class="report-header">
        <h3>📊 Reporte del Inventario</h3>
        <small>Generado: ${generatedAt}</small>
      </div>
      <div class="report-stats">
        <div class="rstat"><span>${total}</span><small>Total</small></div>
        <div class="rstat"><span>${activeCount}</span><small>En stock</small></div>
        <div class="rstat"><span>${inactiveCount}</span><small>Agotados</small></div>
        <div class="rstat"><span>${formatCurrency(inventoryValue)}</span><small>Valor inventario</small></div>
        <div class="rstat"><span>${formatCurrency(avgPrice)}</span><small>Precio promedio</small></div>
        <div class="rstat alert"><span>${lowStockCount}</span><small>Stock bajo ⚠️</small></div>
      </div>
      <div class="report-tables">
        <div class="report-table">
          <h4>Por Categoría</h4>
          <table><thead><tr><th>Categoría</th><th>Qty</th></tr></thead>
          <tbody>${categoryRows}</tbody></table>
        </div>
        <div class="report-table">
          <h4>Por Demanda</h4>
          <table><thead><tr><th>Demanda</th><th>Qty</th></tr></thead>
          <tbody>${demandRows}</tbody></table>
        </div>
        <div class="report-table report-table--full">
          <h4>🏆 Top ${topItems.length} por Precio</h4>
          <table><thead><tr><th>Instrumento</th><th>Marca</th><th>Precio</th></tr></thead>
          <tbody>${topRows}</tbody></table>
        </div>
      </div>
    </div>
  `;
};