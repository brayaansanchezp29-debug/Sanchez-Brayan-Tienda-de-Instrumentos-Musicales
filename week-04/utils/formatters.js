// ============================================================
// utils/formatters.js — Funciones de formateo
// Bootcamp JavaScript ES2023 — Semana 4
// ============================================================

import { APP_CONFIG, REPORT_CONFIG } from "../config.js";

// Named export: formatear precio en COP
export const formatCurrency = (value) =>
  new Intl.NumberFormat(REPORT_CONFIG.CURRENCY_LOCALE, {
    style: "currency", currency: APP_CONFIG.CURRENCY, minimumFractionDigits: 0,
  }).format(value);

// Named export: formatear número con separadores
export const formatNumber = (value) =>
  new Intl.NumberFormat(REPORT_CONFIG.CURRENCY_LOCALE).format(value);

// Named export: formatear fecha ISO a legible
export const formatDate = (isoDate) => {
  if (!isoDate) return "—";
  // Destructuring del array generado por split
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
};

// Named export: truncar texto largo
export const truncate = (text, maxLength = 60) =>
  text?.length > maxLength ? `${text.slice(0, maxLength)}…` : (text ?? "");

// Named export: capitalizar primera letra
export const capitalize = ([first = "", ...rest] = []) => // destructuring de array
  first.toUpperCase() + rest.join("");