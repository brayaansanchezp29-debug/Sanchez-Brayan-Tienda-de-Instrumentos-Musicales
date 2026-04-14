// ============================================================
// ui/events.js — Event Handlers
// Bootcamp JavaScript ES2023 — Semana 4
// ============================================================

import {
  getInstruments, addInstrument, updateInstrument,
  deleteInstrument, filterInstruments,
} from "../services/index.js";

import { validateInstrument }                                           from "../utils/index.js";
import { renderList, renderHeaderStats, renderCount, showToast, showLoader } from "./render.js";

// Estado de filtros activos (destructuring al leer)
let activeFilters = { query: "", category: "all", status: "all", demand: "all" };
let editingId     = null;

// ── Actualización general de la vista ────────────────────────
const refreshView = () => {
  const filtered = filterInstruments(activeFilters); // pasa filtros con destructuring
  renderList(filtered);
  renderCount(filtered.length);
  renderHeaderStats(getInstruments());
};

// ── Formulario ────────────────────────────────────────────────

// Named export: inicializa el formulario de instrumento
export const initForm = () => {
  const form = document.getElementById("instrument-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Extrae valores del formulario — objeto para destructuring en validate/add
    const formData = {
      name:        document.getElementById("fi-name").value.trim(),
      category:    document.getElementById("fi-category").value,
      brand:       document.getElementById("fi-brand").value.trim(),
      price:       document.getElementById("fi-price").value,
      stock:       document.getElementById("fi-stock").value,
      demand:      document.getElementById("fi-demand").value,
      skillLevel:  document.getElementById("fi-skillLevel").value,
      description: document.getElementById("fi-description").value.trim(),
    };

    // Destructuring del resultado de validación
    const { isValid, firstError } = validateInstrument(formData);
    if (!isValid) { showToast(`❌ ${firstError}`); return; }

    try {
      if (editingId) {
        updateInstrument(editingId, formData);
        showToast(`✏️ "${formData.name}" actualizado`);
        cancelEdit();
      } else {
        const { name } = addInstrument(formData); // destructuring del retorno
        showToast(`🎸 "${name}" agregado al inventario`);
      }
      form.reset();
      refreshView();
    } catch ({ message }) { // destructuring del error
      showToast(`❌ ${message}`);
    }
  });

  document.getElementById("btn-cancel-edit").addEventListener("click", () => {
    cancelEdit();
    document.getElementById("instrument-form").reset();
  });
};

const cancelEdit = () => {
  editingId = null;
  document.getElementById("form-title").textContent       = "➕ Agregar Instrumento";
  document.getElementById("btn-submit").textContent       = "💾 Guardar";
  document.getElementById("btn-cancel-edit").classList.add("hidden");
};

// ── Lista: delegación de eventos ──────────────────────────────

export const initListEvents = () => {
  document.getElementById("list-container").addEventListener("click", ({ target }) => {
    const btn = target.closest("[data-id]");
    if (!btn) return;

    const id = btn.dataset.id;

    if (btn.classList.contains("btn-edit")) {
      const inst = getInstruments().find(({ id: iid }) => String(iid) === id);
      if (!inst) return;

      editingId = inst.id;

      // Destructuring de la instancia para cargar en el formulario
      const { name, category, brand, price, stock, demand, skillLevel, description } = inst;
      document.getElementById("fi-name").value        = name;
      document.getElementById("fi-category").value    = category;
      document.getElementById("fi-brand").value       = brand;
      document.getElementById("fi-price").value       = price;
      document.getElementById("fi-stock").value       = stock;
      document.getElementById("fi-demand").value      = demand;
      document.getElementById("fi-skillLevel").value  = skillLevel;
      document.getElementById("fi-description").value = description;

      document.getElementById("form-title").textContent      = "✏️ Editar Instrumento";
      document.getElementById("btn-submit").textContent      = "💾 Actualizar";
      document.getElementById("btn-cancel-edit").classList.remove("hidden");
      document.getElementById("instrument-form").scrollIntoView({ behavior: "smooth" });

    } else if (btn.classList.contains("btn-delete")) {
      const inst = getInstruments().find(({ id: iid }) => String(iid) === id);
      if (confirm(`¿Eliminar "${inst?.name}"?`)) {
        try {
          const { name } = deleteInstrument(inst.id); // destructuring del retorno
          showToast(`🗑️ "${name}" eliminado`);
          refreshView();
        } catch ({ message }) {
          showToast(`❌ ${message}`);
        }
      }
    }
  });
};

// ── Filtros ───────────────────────────────────────────────────

export const initFilters = () => {
  document.getElementById("search-input").addEventListener("input", ({ target: { value } }) => {
    activeFilters = { ...activeFilters, query: value }; // spread inmutable
    refreshView();
  });

  document.getElementById("filter-category").addEventListener("change", ({ target: { value } }) => {
    activeFilters = { ...activeFilters, category: value };
    refreshView();
  });

  document.getElementById("filter-status").addEventListener("change", ({ target: { value } }) => {
    activeFilters = { ...activeFilters, status: value };
    refreshView();
  });

  document.getElementById("filter-demand").addEventListener("change", ({ target: { value } }) => {
    activeFilters = { ...activeFilters, demand: value };
    refreshView();
  });
};

// ── Dynamic Import: Reportes ──────────────────────────────────

export const initReportsButton = () => {
  document.getElementById("btn-reports").addEventListener("click", async () => {
    showLoader(true);
    try {
      // DYNAMIC IMPORT — carga bajo demanda
      const { generateReport, renderReport } = await import("../features/reports.js");
      const report     = generateReport(getInstruments());
      const reportHtml = renderReport(report);

      document.getElementById("report-section").innerHTML = reportHtml;
      document.getElementById("report-section").classList.remove("hidden");
      document.getElementById("report-section").scrollIntoView({ behavior: "smooth" });
      showToast("📊 Reporte generado correctamente");
    } catch ({ message }) { // destructuring del error
      showToast(`❌ Error al cargar reporte: ${message}`);
    } finally {
      showLoader(false);
    }
  });
};

// ── Dynamic Import: Exportar CSV ──────────────────────────────

export const initExportButton = () => {
  document.getElementById("btn-export-csv").addEventListener("click", async () => {
    showLoader(true);
    try {
      // DYNAMIC IMPORT — carga bajo demanda
      const { exportToCSV } = await import("../features/export.js");
      const result = exportToCSV(getInstruments());
      showToast(result);
    } catch ({ message }) {
      showToast(`❌ Error al exportar: ${message}`);
    } finally {
      showLoader(false);
    }
  });

  document.getElementById("btn-copy-summary").addEventListener("click", async () => {
    showLoader(true);
    try {
      // DYNAMIC IMPORT — segundo módulo de features
      const { exportSummary } = await import("../features/export.js");
      const summary = exportSummary(getInstruments());
      await navigator.clipboard.writeText(summary);
      showToast("📋 Resumen copiado al portapapeles");
    } catch ({ message }) {
      showToast(`❌ Error: ${message}`);
    } finally {
      showLoader(false);
    }
  });
};

// ── Tema ──────────────────────────────────────────────────────

export const initTheme = () => {
  let currentTheme = localStorage.getItem("theme") ?? "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);
  document.getElementById("btn-theme").textContent = currentTheme === "dark" ? "🌙" : "☀️";

  document.getElementById("btn-theme").addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    document.getElementById("btn-theme").textContent = currentTheme === "dark" ? "🌙" : "☀️";
    localStorage.setItem("theme", currentTheme);
  });
};

// Named export: función para refrescar desde fuera
export { refreshView };