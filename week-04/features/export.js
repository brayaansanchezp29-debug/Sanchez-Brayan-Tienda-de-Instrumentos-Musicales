// ============================================================
// features/export.js — Módulo de Exportación CSV (Dynamic Import)
// Se carga bajo demanda, NO se importa estáticamente
// Bootcamp JavaScript ES2023 — Semana 4
// ============================================================

import { formatCurrency, formatDate } from "../utils/index.js";

// Named export: genera y descarga CSV de los instrumentos
export const exportToCSV = (instruments) => {
  // Cabeceras del CSV
  const headers = ["ID", "Nombre", "Categoría", "Marca", "Precio", "Stock", "Demanda", "Nivel", "Estado", "Creado"];

  // Filas — destructuring en map para extraer campos específicos
  const rows = instruments.map(({
    id, name, category, brand, price, stock,
    demand, skillLevel, isActive, createdAt,
  }) => [
    String(id).slice(-6),
    name,
    category,
    brand,
    formatCurrency(price),
    stock,
    demand,
    skillLevel,
    isActive ? "En stock" : "Agotado",
    formatDate(createdAt),
  ].map((cell) => `"${cell}"`).join(","));

  const csvContent = [headers.join(","), ...rows].join("\n");

  // Crear blob y descargar
  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url  = URL.createObjectURL(blob);
  const link = document.createElement("a");

  // Destructuring para asignar propiedades al link
  Object.assign(link, { href: url, download: `armonia-inventario-${new Date().toISOString().split("T")[0]}.csv` });
  link.click();
  URL.revokeObjectURL(url);

  return `✅ CSV exportado con ${instruments.length} instrumentos.`;
};

// Named export: genera texto de resumen para copiar
export const exportSummary = (instruments) => {
  const lines = instruments.map(({ name, brand, price, stock, isActive }) =>
    `• ${name} (${brand}) — ${formatCurrency(price)} — Stock: ${stock} — ${isActive ? "En stock" : "Agotado"}`
  );

  return `🎸 ARMONÍA MUSIC STORE — Inventario\n${"─".repeat(40)}\n${lines.join("\n")}`;
};