// ============================================================
// models/Instrument.js — Modelo principal del dominio
// Bootcamp JavaScript ES2023 — Semana 4
// ============================================================

import { CATEGORIES, DEMAND_LEVELS, SKILL_LEVELS, APP_CONFIG } from "../config.js";

// Default export: clase principal del dominio
export default class Instrument {
  // Destrucuring en el constructor (parámetro objeto)
  constructor({
    id       = Date.now() + Math.random(),
    name,
    category,
    brand      = "Sin marca",
    price      = 0,
    stock      = 0,
    demand     = "medium",
    skillLevel = "beginner",
    description = "",
    createdAt  = new Date().toISOString().split("T")[0],
    updatedAt  = null,
  }) {
    // Validaciones básicas
    if (!name?.trim())  throw new Error("El nombre es obligatorio.");
    if (!category)      throw new Error("La categoría es obligatoria.");
    if (price < 0)      throw new Error("El precio no puede ser negativo.");
    if (stock < 0)      throw new Error("El stock no puede ser negativo.");

    // Asignación con destructuring de los objetos de configuración
    this.id          = id;
    this.name        = name.trim();
    this.category    = category;
    this.brand       = brand.trim();
    this.price       = Number(price);
    this.stock       = Number(stock);
    this.demand      = demand;
    this.skillLevel  = skillLevel;
    this.description = description.trim();
    this.createdAt   = createdAt;
    this.updatedAt   = updatedAt;
  }

  // Getter: instrumento activo si tiene stock
  get isActive() {
    return this.stock > 0;
  }

  // Getter: alerta de stock bajo
  get isLowStock() {
    return this.stock > 0 && this.stock <= APP_CONFIG.LOW_STOCK_THRESHOLD;
  }

  // Getter: objeto de categoría completo (destructuring del mapa)
  get categoryInfo() {
    // Busca la categoría en el objeto CATEGORIES usando find sobre entries
    const found = Object.values(CATEGORIES).find(({ id }) => id === this.category);
    return found ?? { id: this.category, name: this.category, emoji: "🎵" };
  }

  // Getter: objeto de demanda completo
  get demandInfo() {
    const found = Object.values(DEMAND_LEVELS).find(({ id }) => id === this.demand);
    return found ?? { id: this.demand, label: this.demand, emoji: "⚡" };
  }

  // Getter: objeto de nivel completo
  get skillLevelInfo() {
    const found = Object.values(SKILL_LEVELS).find(({ id }) => id === this.skillLevel);
    return found ?? { id: this.skillLevel, label: this.skillLevel };
  }

  // Retorna un resumen del instrumento (destructuring en el método)
  getSummary() {
    const { emoji, name: catName } = this.categoryInfo;       // destructuring de retorno
    const { label: demandLabel }   = this.demandInfo;         // destructuring con alias
    const { label: levelLabel }    = this.skillLevelInfo;
    return `${emoji} ${this.name} | ${catName} | ${this.brand} | Demanda: ${demandLabel} | Nivel: ${levelLabel}`;
  }

  // Serializa a objeto plano para LocalStorage
  toJSON() {
    // Destructuring para construir el objeto de retorno limpiamente
    const {
      id, name, category, brand, price, stock,
      demand, skillLevel, description, createdAt, updatedAt,
    } = this;
    return { id, name, category, brand, price, stock, demand, skillLevel, description, createdAt, updatedAt };
  }

  // Método estático: crear instancia desde objeto plano (desde LocalStorage)
  static fromJSON(obj) {
    return new Instrument(obj); // el constructor ya hace destructuring
  }
}