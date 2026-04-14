// ============================================================
// utils/validators.js — Funciones de validación
// Bootcamp JavaScript ES2023 — Semana 4
// ============================================================

// Named export: valida que un string no esté vacío
export const isNonEmpty = (value) => Boolean(value?.trim());

// Named export: valida número positivo
export const isPositiveNumber = (value) => !isNaN(value) && Number(value) >= 0;

// Named export: valida objeto instrumento completo
// Destructuring del parámetro con valores por defecto
export const validateInstrument = ({
  name     = "",
  category = "",
  price    = -1,
  stock    = -1,
} = {}) => {
  const errors = []; // array de errores acumulados

  if (!isNonEmpty(name))          errors.push("El nombre es obligatorio.");
  if (!isNonEmpty(category))      errors.push("La categoría es obligatoria.");
  if (!isPositiveNumber(price))   errors.push("El precio debe ser un número positivo.");
  if (!isPositiveNumber(stock))   errors.push("El stock debe ser un número positivo.");

  // Retorno con destructuring implícito — objeto con shorthand
  return {
    isValid: errors.length === 0,
    errors,
    firstError: errors[0] ?? null,
  };
};