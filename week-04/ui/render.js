// ============================================================
// ui/render.js — Funciones de renderizado del DOM
// Bootcamp JavaScript ES2023 — Semana 4
// ============================================================

import { formatCurrency, formatDate, truncate } from "../utils/index.js";
import { getStatistics }                         from "../services/index.js";
import { DEFAULT_CATEGORIES }                    from "../models/index.js";
import { APP_CONFIG }                            from "../config.js";

// Named export: renderiza la lista de instrumentos
// Destructuring en el parámetro items del map
export const renderList = (items) => {
  const container = document.getElementById("list-container");

  if (!items.length) {
    container.innerHTML = `<div class="empty-state">🎵 No se encontraron instrumentos</div>`;
    return;
  }

  container.innerHTML = items
    .map((inst) => {
      // Destructuring de la instancia para usar en el template
      const { id, name, brand, price, stock, isActive, isLowStock, createdAt } = inst;
      const { emoji, name: catName } = inst.categoryInfo;   // destructuring anidado
      const { label: demLabel, emoji: demEmoji }  = inst.demandInfo;
      const { label: lvlLabel }                   = inst.skillLevelInfo;

      return `
        <div class="item-card ${!isActive ? "item-inactive" : ""} ${isLowStock ? "item-low-stock" : ""}" data-id="${id}">
          <div class="item-card-left">
            <span class="item-emoji">${emoji}</span>
          </div>
          <div class="item-card-body">
            <div class="item-card-header">
              <h4 class="item-name">${name}</h4>
              <div class="item-badges">
                <span class="badge badge-category">${emoji} ${catName}</span>
                <span class="badge ${isActive ? "badge-active" : "badge-inactive"}">
                  ${isActive ? "✅ En stock" : "❌ Agotado"}
                </span>
                ${isLowStock ? `<span class="badge badge-warn">⚠️ Stock bajo</span>` : ""}
                <span class="badge badge-demand">${demEmoji} ${demLabel}</span>
              </div>
            </div>
            <div class="item-meta">
              <span>🏷️ ${brand}</span>
              <span>💰 ${formatCurrency(price)}</span>
              <span>📦 ${stock} uds.</span>
              <span>🎓 ${lvlLabel}</span>
              <span>📅 ${formatDate(createdAt)}</span>
            </div>
          </div>
          <div class="item-card-actions">
            <button class="btn btn-sm btn-edit"   data-id="${id}" title="Editar">✏️</button>
            <button class="btn btn-sm btn-delete" data-id="${id}" title="Eliminar">🗑️</button>
          </div>
        </div>
      `;
    }).join("");
};

// Named export: renderiza estadísticas rápidas en el header
export const renderHeaderStats = (instruments) => {
  // Destructuring del retorno de getStatistics
  const { total, activeCount, inventoryValue } = getStatistics(instruments);
  document.getElementById("hs-total").textContent    = total;
  document.getElementById("hs-active").textContent   = activeCount;
  document.getElementById("hs-value").textContent    = formatCurrency(inventoryValue);
};

// Named export: renderiza el selector de categorías en el formulario
export const renderCategoryOptions = (selectId) => {
  const select = document.getElementById(selectId);
  // Destructuring en forEach para extraer id, name, emoji de cada categoría
  DEFAULT_CATEGORIES.forEach(({ id, name, emoji }) => {
    const opt   = document.createElement("option");
    opt.value   = id;
    opt.textContent = `${emoji} ${name}`;
    select.appendChild(opt);
  });
};

// Named export: cuenta de resultados
export const renderCount = (count) => {
  document.getElementById("items-count").textContent =
    `${count} instrumento${count !== 1 ? "s" : ""}`;
};

// Named export: renderiza categorías como filtros en la UI
export const renderCategoryFilters = () => {
  const select = document.getElementById("filter-category");
  DEFAULT_CATEGORIES.forEach(({ id, name, emoji }) => {
    const opt       = document.createElement("option");
    opt.value       = id;
    opt.textContent = `${emoji} ${name}`;
    select.appendChild(opt);
  });
};

// Named export: muestra toast de notificación
export const showToast = (message) => {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
};

// Named export: muestra u oculta el spinner de carga
export const showLoader = (show = true) => {
  const loader = document.getElementById("loader");
  if (loader) loader.classList.toggle("hidden", !show);
};