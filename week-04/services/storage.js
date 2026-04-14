// ============================================================
// services/storage.js — Servicio de persistencia LocalStorage
// Bootcamp JavaScript ES2023 — Semana 4
// ============================================================

import { APP_CONFIG } from "../config.js";
import { Instrument }  from "../models/index.js";

const { STORAGE_KEY } = APP_CONFIG; // destructuring de configuración

// Named export: guardar instrumentos
export const saveInstruments = (instruments) => {
  // map con destructuring implícito en toJSON
  localStorage.setItem(STORAGE_KEY, JSON.stringify(instruments.map((i) => i.toJSON())));
};

// Named export: cargar instrumentos
export const loadInstruments = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    // map con destructuring del objeto plano al crear la instancia
    return JSON.parse(raw).map((obj) => Instrument.fromJSON(obj));
  } catch {
    return null;
  }
};

// Named export: limpiar almacenamiento
export const clearStorage = () => {
  localStorage.removeItem(STORAGE_KEY);
};

// Named export: verificar si hay datos guardados
export const hasStoredData = () => {
  return Boolean(localStorage.getItem(STORAGE_KEY));
};