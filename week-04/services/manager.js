// ============================================================
// services/manager.js — Lógica principal de gestión
// Bootcamp JavaScript ES2023 — Semana 4
// ============================================================

import { Instrument }                                          from "../models/index.js";
import { saveInstruments, loadInstruments }                    from "./storage.js";
import { APP_CONFIG }                                          from "../config.js";

// Estado interno del manager (inmutable — siempre se reemplaza)
let instruments = [];

// ── Inicialización ────────────────────────────────────────────

// Named export: inicializa cargando desde LocalStorage o datos iniciales
export const initManager = () => {
  const stored = loadInstruments();
  instruments  = stored ?? getInitialData();
  if (!stored) saveInstruments(instruments); // persiste si era la primera vez
};

// Datos iniciales de ejemplo
const getInitialData = () => [
  new Instrument({ name: "Guitarra Eléctrica Fender Stratocaster", category: "strings",     brand: "Fender",  price: 3_500_000, stock: 5, demand: "high",   skillLevel: "intermediate", description: "Guitarra de cuerpo sólido con pastillas single-coil" }),
  new Instrument({ name: "Piano Digital Yamaha P-45",               category: "keyboards",   brand: "Yamaha",  price: 2_800_000, stock: 3, demand: "high",   skillLevel: "intermediate", description: "Piano digital portátil con 88 teclas pesadas" }),
  new Instrument({ name: "Batería Acústica Pearl Export",           category: "percussion",  brand: "Pearl",   price: 4_200_000, stock: 2, demand: "medium", skillLevel: "intermediate", description: "Set completo de batería para presentaciones" }),
  new Instrument({ name: "Bajo Eléctrico Ibanez GSR200",            category: "strings",     brand: "Ibanez",  price: 1_800_000, stock: 0, demand: "medium", skillLevel: "beginner",     description: "Bajo de cuerpo sólido para principiantes" }),
  new Instrument({ name: "Saxofón Alto Yamaha YAS-280",             category: "winds",       brand: "Yamaha",  price: 3_100_000, stock: 4, demand: "low",    skillLevel: "beginner",     description: "Saxofón alto de nivel iniciación" }),
  new Instrument({ name: "Teclado Controlador Arturia MiniLab Mk3", category: "keyboards",   brand: "Arturia", price: 680_000,   stock: 8, demand: "high",   skillLevel: "beginner",     description: "Controlador MIDI compacto con 25 teclas" }),
  new Instrument({ name: "Violín 4/4 Stentor Student II",           category: "strings",     brand: "Stentor", price: 950_000,   stock: 2, demand: "low",    skillLevel: "beginner",     description: "Violín de estudio con estuche y arco" }),
  new Instrument({ name: "Trompeta Bach TR300H",                    category: "winds",       brand: "Bach",    price: 2_200_000, stock: 1, demand: "medium", skillLevel: "intermediate", description: "Trompeta en Sib con campana de latón" }),
];

// ── Getters del estado ────────────────────────────────────────

// Named export: retorna copia inmutable del array
export const getInstruments = () => [...instruments];

// Named export: busca por ID
export const findById = (id) =>
  instruments.find(({ id: iid }) => iid === id) ?? null; // destructuring en find

// ── CRUD ──────────────────────────────────────────────────────

// Named export: agregar instrumento
// Destructuring en el parámetro de la función (criterio obligatorio)
export const addInstrument = ({ name, category, brand, price, stock, demand, skillLevel, description }) => {
  const newInstrument = new Instrument({ name, category, brand, price, stock, demand, skillLevel, description });
  instruments = [...instruments, newInstrument]; // spread inmutable
  saveInstruments(instruments);
  return newInstrument;
};

// Named export: actualizar instrumento
export const updateInstrument = (id, updates) => {
  instruments = instruments.map((inst) =>
    inst.id === id
      ? new Instrument({ ...inst.toJSON(), ...updates, updatedAt: new Date().toISOString().split("T")[0] })
      : inst
  );
  saveInstruments(instruments);
  return findById(id);
};

// Named export: eliminar instrumento
export const deleteInstrument = (id) => {
  const target = findById(id);
  if (!target) throw new Error(`Instrumento con id ${id} no encontrado.`);
  instruments = instruments.filter(({ id: iid }) => iid !== id); // destructuring en filter
  saveInstruments(instruments);
  return target;
};

// ── Filtros ───────────────────────────────────────────────────

// Named export: aplica todos los filtros — destructuring de parámetro
export const filterInstruments = ({
  query    = "",
  category = "all",
  status   = "all",
  demand   = "all",
} = {}) => {
  // Destructuring en cada iteración del filter
  return instruments
    .filter(({ name, brand, description }) =>
      !query.trim() ||
      name.toLowerCase().includes(query.toLowerCase()) ||
      brand.toLowerCase().includes(query.toLowerCase()) ||
      description.toLowerCase().includes(query.toLowerCase())
    )
    .filter(({ category: cat }) => category === "all" || cat === category)
    .filter(({ isActive })      => status === "all"   || (status === "active" ? isActive : !isActive))
    .filter(({ demand: dem })   => demand === "all"   || dem === demand);
};

// ── Estadísticas ──────────────────────────────────────────────

// Named export: estadísticas — destructuring en retorno
export const getStatistics = (items = instruments) => {
  // Reduce con destructuring en el callback
  const totals = items.reduce(
    (acc, { price, stock, isActive, category, demand }) => ({
      inventoryValue: acc.inventoryValue + price * stock,
      totalStock:     acc.totalStock + stock,
      activeCount:    acc.activeCount + (isActive ? 1 : 0),
      inactiveCount:  acc.inactiveCount + (!isActive ? 1 : 0),
      byCategory:     { ...acc.byCategory, [category]: (acc.byCategory[category] ?? 0) + 1 },
      byDemand:       { ...acc.byDemand,   [demand]:   (acc.byDemand[demand]   ?? 0) + 1 },
    }),
    { inventoryValue: 0, totalStock: 0, activeCount: 0, inactiveCount: 0, byCategory: {}, byDemand: {} }
  );

  // Destructuring del resultado del reduce para calcular derivados
  const { inventoryValue, totalStock, activeCount, inactiveCount, byCategory, byDemand } = totals;

  const avgPrice = items.length > 0
    ? Math.round(items.reduce((s, { price }) => s + price, 0) / items.length)
    : 0;

  const lowStockItems = items.filter(({ isLowStock }) => isLowStock);

  // Retorno con destructuring implícito en el objeto — shorthand
  return {
    total: items.length,
    activeCount,
    inactiveCount,
    inventoryValue,
    totalStock,
    avgPrice,
    byCategory,
    byDemand,
    lowStockItems,
    lowStockCount: lowStockItems.length,
  };
};

// Named export: top instrumentos por precio
export const getTopByPrice = (n = APP_CONFIG.MAX_TOP_ITEMS ?? 5) =>
  [...instruments]
    .sort(({ price: a }, { price: b }) => b - a) // destructuring en sort
    .slice(0, n);