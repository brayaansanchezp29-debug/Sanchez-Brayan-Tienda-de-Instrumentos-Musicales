// ============================================================
// models/Category.js — Modelo de Categoría
// Bootcamp JavaScript ES2023 — Semana 4
// ============================================================

// Default export: clase Category
export default class Category {
  // Destructuring en constructor
  constructor({ id, name, emoji = "🎵", description = "" }) {
    if (!id?.trim())   throw new Error("El id de categoría es obligatorio.");
    if (!name?.trim()) throw new Error("El nombre de categoría es obligatorio.");

    this.id          = id.trim();
    this.name        = name.trim();
    this.emoji       = emoji;
    this.description = description.trim();
  }

  // Retorna la etiqueta completa con emoji
  getLabel() {
    return `${this.emoji} ${this.name}`;
  }

  toJSON() {
    const { id, name, emoji, description } = this; // destructuring para serializar
    return { id, name, emoji, description };
  }

  static fromJSON(obj) {
    return new Category(obj);
  }
}

// Named export: categorías predefinidas de la tienda
export const DEFAULT_CATEGORIES = [
  new Category({ id: "strings",     name: "Cuerdas",    emoji: "🎸", description: "Guitarras, bajos, violines y más" }),
  new Category({ id: "keyboards",   name: "Teclados",   emoji: "🎹", description: "Pianos, sintetizadores y controladores" }),
  new Category({ id: "percussion",  name: "Percusión",  emoji: "🥁", description: "Baterías, cajones y platillos" }),
  new Category({ id: "winds",       name: "Vientos",    emoji: "🎷", description: "Saxofones, trompetas y flautas" }),
  new Category({ id: "accessories", name: "Accesorios", emoji: "🎵", description: "Cuerdas, pedales y accesorios varios" }),
];