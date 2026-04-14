// ============================================================
// config.js — Configuración y constantes de la aplicación
// Bootcamp JavaScript ES2023 — Semana 4
// Dominio: Tienda de Instrumentos Musicales
// ============================================================

// Configuración general de la aplicación
export const APP_CONFIG = {
  APP_NAME:    "Armonía Music Store",
  VERSION:     "4.0.0",
  STORAGE_KEY: "armonia_modular_data",
  CURRENCY:    "COP",
  LOW_STOCK_THRESHOLD: 2, // alerta cuando stock <= este valor
};

// Categorías de instrumentos (named export)
export const CATEGORIES = {
  STRINGS:     { id: "strings",     name: "Cuerdas",    emoji: "🎸" },
  KEYBOARDS:   { id: "keyboards",   name: "Teclados",   emoji: "🎹" },
  PERCUSSION:  { id: "percussion",  name: "Percusión",  emoji: "🥁" },
  WINDS:       { id: "winds",       name: "Vientos",    emoji: "🎷" },
  ACCESSORIES: { id: "accessories", name: "Accesorios", emoji: "🎵" },
};

// Niveles de demanda
export const DEMAND_LEVELS = {
  HIGH:   { id: "high",   label: "Alta",  emoji: "🔴" },
  MEDIUM: { id: "medium", label: "Media", emoji: "🟡" },
  LOW:    { id: "low",    label: "Baja",  emoji: "🟢" },
};

// Niveles de dificultad del instrumento
export const SKILL_LEVELS = {
  BEGINNER:     { id: "beginner",     label: "Principiante" },
  INTERMEDIATE: { id: "intermediate", label: "Intermedio" },
  PROFESSIONAL: { id: "professional", label: "Profesional" },
};

// Configuración de reportes
export const REPORT_CONFIG = {
  MAX_TOP_ITEMS:      5,
  CHART_COLORS:       ["#f0522d", "#4ade80", "#fbbf24", "#60a5fa", "#c084fc"],
  CURRENCY_LOCALE:    "es-CO",
};