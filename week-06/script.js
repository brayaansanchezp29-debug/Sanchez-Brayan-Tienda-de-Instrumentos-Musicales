// ============================================================
// script.js — Validador de Formularios
// Bootcamp JavaScript ES2023 — Semana 6
// Dominio: Tienda de Instrumentos Musicales (E-Commerce & Retail)
//
// Conceptos aplicados:
//   RegExp, grupos de captura nombrados, matchAll(), flag /d (ES2022),
//   replaceAll(), trimStart(), trimEnd(), includes(), startsWith(),
//   endsWith(), tagged templates, sanitización XSS
// ============================================================

// ============================================================
// 1. PATRONES RegExp — Todos los campos del formulario
// ============================================================

const patterns = {
  // Nombre: 2-50 caracteres, solo letras (incluyendo tildes y ñ), espacios y puntos
  name: /^[a-zA-ZÀ-ÿñÑ][a-zA-ZÀ-ÿñÑ\s.'-]{1,49}$/,

  // Email: con grupos de captura nombrados para extraer partes
  email: /^(?<user>[a-zA-Z0-9._%+\-]+)@(?<domain>[a-zA-Z0-9.\-]+)\.(?<tld>[a-zA-Z]{2,})$/,

  // Teléfono colombiano: +57 3XX XXX XXXX o 3XX XXX XXXX o 601 XXX XXXX
  phone: /^(?:\+57\s?)?(?:(?:3[0-9]{2}|60[1-9])\s?\d{3}\s?\d{4})$/,

  // Contraseña: mín 8 chars (la fortaleza se evalúa por separado)
  password: /^.{8,}$/,

  // Fecha de nacimiento: DD/MM/YYYY con grupos nombrados
  birthdate: /^(?<day>\d{2})\/(?<month>\d{2})\/(?<year>\d{4})$/,

  // URL: http o https con dominio válido
  url: /^https?:\/\/(?:www\.)?[a-zA-Z0-9\-]+(?:\.[a-zA-Z]{2,})+(?:\/[^\s]*)?$/,

  // ── Campos específicos del dominio ──

  // Código de instrumento: TIM-001 (3 letras mayúsculas + guion + 3 dígitos)
  instrumentCode: /^[A-Z]{2,4}-\d{3,5}$/,

  // Precio COP: número entre 1.000 y 999.999.999 (con o sin separadores de miles)
  price: /^(?:[1-9]\d{0,2}(?:\.\d{3})*|[1-9]\d*)$/,

  // Marca del instrumento: 2-30 caracteres, letras, números, espacios y apóstrofes
  brand: /^[a-zA-ZÀ-ÿñÑ0-9][a-zA-ZÀ-ÿñÑ0-9\s'&.-]{1,29}$/,
};

// ============================================================
// 2. SANITIZACIÓN — Prevención de XSS
//    Usa replaceAll() (método moderno de strings)
// ============================================================

const sanitizeInput = (input) => {
  if (typeof input !== "string") return "";
  return input
    .replaceAll("&",  "&amp;")   // replaceAll() — ES2021
    .replaceAll("<",  "&lt;")
    .replaceAll(">",  "&gt;")
    .replaceAll('"',  "&quot;")
    .replaceAll("'",  "&#x27;")
    .replaceAll("/",  "&#x2F;")
    .trimStart()                  // trimStart() — ES2019
    .trimEnd();                   // trimEnd()   — ES2019
};

// ============================================================
// 3. TAGGED TEMPLATE — Para mensajes de error con contexto
// ============================================================

const errorMsg = (strings, ...values) => {
  // Tagged template: construye mensajes de error formateados
  return strings.reduce((result, str, i) => {
    const val = values[i - 1];
    return result + (val !== undefined ? `[${val}]` : "") + str;
  });
};

// ============================================================
// 4. VALIDADORES — Cada uno retorna { isValid, message, formatted }
// ============================================================

const validators = {

  // ── Nombre ──────────────────────────────────────────────────
  validateName(value) {
    const clean = sanitizeInput(value);

    if (!clean) return { isValid: false, message: "El nombre es obligatorio.", formatted: clean };
    if (clean.length < 2) return { isValid: false, message: "El nombre debe tener al menos 2 caracteres.", formatted: clean };
    if (clean.length > 50) return { isValid: false, message: "El nombre no puede superar 50 caracteres.", formatted: clean };
    if (!patterns.name.test(clean)) return { isValid: false, message: "Solo se permiten letras, espacios y puntos.", formatted: clean };

    // Capitaliza cada palabra usando métodos modernos de string
    const formatted = clean
      .toLowerCase()
      .split(" ")
      .map(([first = "", ...rest]) => first.toUpperCase() + rest.join(""))
      .join(" ");

    return { isValid: true, message: "✅ Nombre válido.", formatted };
  },

  // ── Email ────────────────────────────────────────────────────
  validateEmail(value) {
    const clean = sanitizeInput(value).toLowerCase();

    if (!clean) return { isValid: false, message: "El email es obligatorio.", formatted: clean };

    const match = clean.match(patterns.email);
    if (!match) return { isValid: false, message: "Formato de email inválido. Ejemplo: usuario@dominio.com", formatted: clean };

    // Grupos de captura nombrados para mostrar info extra
    const { user, domain, tld } = match.groups;

    // includes(), startsWith(), endsWith() — métodos modernos de string
    const isDomainSuspect = ["tempmail", "guerrilla", "mailinator"].some(d => domain.includes(d));
    if (isDomainSuspect) return { isValid: false, message: `Dominio ${domain} no permitido. Usa un email personal o corporativo.`, formatted: clean };

    return {
      isValid: true,
      message: `✅ Email válido — usuario: ${user}, dominio: ${domain}.${tld}`,
      formatted: clean,
    };
  },

  // ── Teléfono ─────────────────────────────────────────────────
  validatePhone(value) {
    // Limpia el valor antes de validar
    const digits = value.replace(/[^\d+]/g, "");

    if (!digits) return { isValid: false, message: "El teléfono es obligatorio.", formatted: "" };

    if (!patterns.phone.test(digits)) {
      return {
        isValid: false,
        message: "Formato inválido. Ejemplos: 3001234567, +57 300 123 4567, 6011234567",
        formatted: digits,
      };
    }

    // Formato automático usando grupos de captura con replace
    const formatted = digits
      .replace(/^\+?57\s?/, "")                                   // quita prefijo país
      .replace(/^(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3");            // grupos con replace

    return { isValid: true, message: "✅ Teléfono válido.", formatted };
  },

  // ── Contraseña ───────────────────────────────────────────────
  validatePassword(value) {
    if (!value) return { isValid: false, message: "La contraseña es obligatoria.", formatted: "" };
    if (value.length < 8) return { isValid: false, message: "La contraseña debe tener al menos 8 caracteres.", formatted: "" };

    // Evalúa cada requisito individualmente con RegExp
    const checks = {
      length:    value.length >= 8,
      lowercase: /[a-z]/.test(value),
      uppercase: /[A-Z]/.test(value),
      number:    /\d/.test(value),
      special:   /[^a-zA-Z0-9]/.test(value),
      long:      value.length >= 12,
    };

    const missing = [];
    if (!checks.lowercase) missing.push("una minúscula");
    if (!checks.uppercase) missing.push("una mayúscula");
    if (!checks.number)    missing.push("un número");
    if (!checks.special)   missing.push("un carácter especial (!@#$...)");

    if (missing.length > 0) {
      return { isValid: false, message: `Falta: ${missing.join(", ")}.`, formatted: "", checks };
    }

    const strength = getPasswordStrength(value);
    return { isValid: true, message: `✅ Contraseña segura (fortaleza: ${strength.label}).`, formatted: "", checks };
  },

  // ── Confirmar contraseña ──────────────────────────────────────
  validateConfirm(value, original) {
    if (!value) return { isValid: false, message: "Confirma tu contraseña.", formatted: "" };
    if (value !== original) return { isValid: false, message: "Las contraseñas no coinciden.", formatted: "" };
    return { isValid: true, message: "✅ Las contraseñas coinciden.", formatted: value };
  },

  // ── Fecha de nacimiento ──────────────────────────────────────
  validateBirthdate(value) {
    if (!value) return { isValid: false, message: "La fecha de nacimiento es obligatoria.", formatted: "" };

    const match = value.match(patterns.birthdate);
    if (!match) return { isValid: false, message: "Formato inválido. Usa DD/MM/YYYY. Ejemplo: 15/03/1990", formatted: value };

    // Grupos de captura nombrados (ES2018+)
    const { day, month, year } = match.groups;
    const date = new Date(`${year}-${month}-${day}`);

    if (isNaN(date.getTime())) return { isValid: false, message: "Fecha inválida.", formatted: value };

    const age = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
    if (age < 16) return { isValid: false, message: "Debes tener al menos 16 años para registrarte.", formatted: value };
    if (age > 120) return { isValid: false, message: "La fecha no parece válida.", formatted: value };

    const formatted = `${day}/${month}/${year}`;
    return { isValid: true, message: `✅ Fecha válida. Edad: ${age} años.`, formatted };
  },

  // ── URL del instrumento ──────────────────────────────────────
  validateUrl(value) {
    const clean = sanitizeInput(value).trim();

    if (!clean) return { isValid: false, message: "La URL es obligatoria.", formatted: "" };
    if (!clean.startsWith("http://") && !clean.startsWith("https://")) {
      return { isValid: false, message: "La URL debe comenzar con http:// o https://", formatted: clean };
    }
    if (!patterns.url.test(clean)) {
      return { isValid: false, message: "URL inválida. Ejemplo: https://www.tienda.com/guitarra-fender", formatted: clean };
    }

    // Verifica si la URL termina con extensión de imagen (extra info)
    const isImage = [".jpg", ".jpeg", ".png", ".webp"].some(ext => clean.endsWith(ext)); // endsWith()

    return {
      isValid: true,
      message: `✅ URL válida.${isImage ? " (imagen detectada)" : ""}`,
      formatted: clean,
    };
  },

  // ── Código de instrumento (campo específico del dominio) ─────
  validateInstrumentCode(value) {
    const clean = sanitizeInput(value).toUpperCase().trim();

    if (!clean) return { isValid: false, message: "El código del instrumento es obligatorio.", formatted: "" };
    if (!patterns.instrumentCode.test(clean)) {
      return {
        isValid: false,
        message: "Formato inválido. Usa: 2-4 letras, guion, 3-5 dígitos. Ejemplos: GTR-001, BAJO-042, TIM-001",
        formatted: clean,
      };
    }

    // Extrae partes con grupo de captura
    const [prefix, number] = clean.split("-");
    return {
      isValid: true,
      message: `✅ Código válido — Prefijo: ${prefix}, N°: ${number}`,
      formatted: clean,
    };
  },

  // ── Precio COP (campo específico del dominio) ────────────────
  validatePrice(value) {
    const clean = sanitizeInput(value).trim();

    if (!clean) return { isValid: false, message: "El precio es obligatorio.", formatted: "" };

    // Elimina separadores de miles para validar el número puro
    const numeric = clean.replaceAll(".", "").replaceAll(",", "");

    if (!/^\d+$/.test(numeric)) {
      return { isValid: false, message: "El precio solo puede contener números y puntos como separadores de miles.", formatted: clean };
    }

    const num = parseInt(numeric, 10);
    if (num < 1_000) return { isValid: false, message: "El precio mínimo es $1.000 COP.", formatted: clean };
    if (num > 999_999_999) return { isValid: false, message: "El precio máximo es $999.999.999 COP.", formatted: clean };

    // Formatea como precio colombiano con Intl
    const formatted = new Intl.NumberFormat("es-CO").format(num);
    return { isValid: true, message: `✅ Precio válido: $${formatted} COP`, formatted };
  },

  // ── Marca del instrumento (campo específico del dominio) ─────
  validateBrand(value) {
    const clean = sanitizeInput(value).trim();

    if (!clean) return { isValid: false, message: "La marca es obligatoria.", formatted: "" };
    if (clean.length < 2) return { isValid: false, message: "La marca debe tener al menos 2 caracteres.", formatted: clean };
    if (!patterns.brand.test(clean)) {
      return { isValid: false, message: "La marca solo puede contener letras, números, espacios y '&.-'", formatted: clean };
    }

    // matchAll() para encontrar todas las palabras con flag /d (hasIndices ES2022)
    const wordMatches = [...clean.matchAll(/\b[a-zA-ZÀ-ÿ]+\b/gd)];
    const wordCount   = wordMatches.length;

    return {
      isValid: true,
      message: `✅ Marca válida (${wordCount} palabra${wordCount !== 1 ? "s" : ""}).`,
      formatted: clean,
    };
  },
};

// ============================================================
// 5. FORTALEZA DE CONTRASEÑA
// ============================================================

const getPasswordStrength = (password) => {
  let score = 0;
  if (password.length >= 8)            score++;
  if (password.length >= 12)           score++;
  if (password.length >= 16)           score++;
  if (/[a-z]/.test(password))          score++;
  if (/[A-Z]/.test(password))          score++;
  if (/\d/.test(password))             score++;
  if (/[^a-zA-Z0-9]/.test(password))  score++;

  // Mapeo de score a nivel
  const levels = [
    { min: 0, label: "Muy débil",  color: "#ef4444", pct: 14 },
    { min: 1, label: "Débil",      color: "#f97316", pct: 28 },
    { min: 2, label: "Regular",    color: "#eab308", pct: 42 },
    { min: 3, label: "Moderada",   color: "#84cc16", pct: 57 },
    { min: 4, label: "Buena",      color: "#22c55e", pct: 71 },
    { min: 5, label: "Fuerte",     color: "#10b981", pct: 85 },
    { min: 6, label: "Muy fuerte", color: "#06b6d4", pct: 100 },
  ];

  return levels.findLast(({ min }) => score >= min) ?? levels[0];
};

// ============================================================
// 6. FORMATEO AUTOMÁTICO EN TIEMPO REAL
// ============================================================

// Formatea el teléfono mientras el usuario escribe
const formatPhoneInput = (value) => {
  // Elimina todo excepto dígitos y '+'
  const digits = value.replace(/[^\d+]/g, "");

  // Aplica formato con replace y grupos de captura
  if (digits.startsWith("+57")) {
    return digits.replace(/^\+57(\d{0,3})(\d{0,3})(\d{0,4})$/, (_, a, b, c) =>
      `+57 ${a}${b ? " " + b : ""}${c ? " " + c : ""}`.trimEnd()
    );
  }

  return digits.replace(/^(\d{0,3})(\d{0,3})(\d{0,4})$/, (_, a, b, c) =>
    `${a}${b ? " " + b : ""}${c ? " " + c : ""}`.trimEnd()
  );
};

// Formatea el precio mientras el usuario escribe
const formatPriceInput = (value) => {
  // Elimina todo excepto dígitos
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  // Añade puntos como separadores de miles
  return parseInt(digits, 10).toLocaleString("es-CO");
};

// Formatea código de instrumento a mayúsculas automáticamente
const formatCodeInput = (value) =>
  sanitizeInput(value).toUpperCase().replace(/[^A-Z0-9-]/g, "");

// ============================================================
// 7. matchAll() con flag /d — Buscar patrones en texto
// ============================================================

// Extrae todos los emails encontrados en un texto (demo de matchAll + /d)
const extractEmailsFromText = (text) => {
  const emailRegex = /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/gd; // flag /d ES2022
  const matches    = [...text.matchAll(emailRegex)];

  return matches.map((m) => ({
    email:   m[0],
    start:   m.indices[0][0], // índices de posición (flag /d)
    end:     m.indices[0][1],
  }));
};

// ============================================================
// 8. CAPA DE INTERFAZ (DOM)
// ============================================================

// Helper para mostrar el resultado de validación en el campo
const setFieldState = (fieldId, result) => {
  const field   = document.getElementById(fieldId);
  const msgEl   = document.getElementById(`${fieldId}-msg`);
  if (!field || !msgEl) return;

  // Usa includes() para saber si el mensaje ya tiene emoji
  field.classList.toggle("field-valid",   result.isValid);
  field.classList.toggle("field-invalid", !result.isValid);
  msgEl.textContent  = result.message;
  msgEl.className    = `field-msg ${result.isValid ? "msg-valid" : "msg-invalid"}`;

  // Si hay valor formateado diferente, actualiza el campo
  if (result.formatted && result.formatted !== field.value && !["password"].includes(fieldId)) {
    field.value = result.formatted;
  }
};

// Actualiza la barra de fortaleza de contraseña
const updateStrengthBar = (value) => {
  const bar    = document.getElementById("strength-bar");
  const label  = document.getElementById("strength-label");
  const checks = document.getElementById("password-checks");
  if (!bar || !label) return;

  if (!value) {
    bar.style.width = "0%";
    bar.style.background = "#555";
    label.textContent = "";
    return;
  }

  const strength = getPasswordStrength(value);
  bar.style.width      = `${strength.pct}%`;
  bar.style.background = strength.color;
  label.textContent    = strength.label;

  // Indicadores de requisitos individuales
  if (checks) {
    checks.innerHTML = [
      { test: value.length >= 8,    label: "Mín. 8 caracteres" },
      { test: /[a-z]/.test(value),  label: "Minúscula"         },
      { test: /[A-Z]/.test(value),  label: "Mayúscula"         },
      { test: /\d/.test(value),     label: "Número"            },
      { test: /[^a-zA-Z0-9]/.test(value), label: "Carácter especial" },
    ].map(({ test, label }) =>
      `<span class="check-item ${test ? "check-ok" : "check-fail"}">${test ? "✅" : "❌"} ${label}</span>`
    ).join("");
  }
};

// ============================================================
// 9. EVENT LISTENERS — Validación en tiempo real
// ============================================================

const initValidation = () => {

  // Nombre
  document.getElementById("name")?.addEventListener("input", ({ target }) => {
    const result = validators.validateName(target.value);
    setFieldState("name", result);
  });

  // Email
  document.getElementById("email")?.addEventListener("input", ({ target }) => {
    const result = validators.validateEmail(target.value);
    setFieldState("email", result);
  });

  // Teléfono — con formato automático
  document.getElementById("phone")?.addEventListener("input", ({ target }) => {
    target.value = formatPhoneInput(target.value);
    const result = validators.validatePhone(target.value);
    setFieldState("phone", result);
  });

  // Contraseña — con barra de fortaleza
  document.getElementById("password")?.addEventListener("input", ({ target }) => {
    updateStrengthBar(target.value);
    const result = validators.validatePassword(target.value);
    setFieldState("password", result);
    // Re-valida confirmar si ya tiene valor
    const confirm = document.getElementById("confirm")?.value;
    if (confirm) {
      setFieldState("confirm", validators.validateConfirm(confirm, target.value));
    }
  });

  // Confirmar contraseña
  document.getElementById("confirm")?.addEventListener("input", ({ target }) => {
    const original = document.getElementById("password")?.value ?? "";
    setFieldState("confirm", validators.validateConfirm(target.value, original));
  });

  // Fecha de nacimiento — formato automático DD/MM/YYYY
  document.getElementById("birthdate")?.addEventListener("input", ({ target }) => {
    // Insertar barras automáticamente
    let v = target.value.replace(/\D/g, "");
    if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
    if (v.length >= 6) v = v.slice(0, 5) + "/" + v.slice(5, 9);
    target.value = v;
    if (v.length === 10) setFieldState("birthdate", validators.validateBirthdate(v));
  });

  // URL
  document.getElementById("url")?.addEventListener("input", ({ target }) => {
    setFieldState("url", validators.validateUrl(target.value));
  });

  // Código de instrumento — formato automático a mayúsculas
  document.getElementById("instrument-code")?.addEventListener("input", ({ target }) => {
    target.value = formatCodeInput(target.value);
    setFieldState("instrument-code", validators.validateInstrumentCode(target.value));
  });

  // Precio — formato automático con separadores
  document.getElementById("price")?.addEventListener("input", ({ target }) => {
    target.value = formatPriceInput(target.value);
    setFieldState("price", validators.validatePrice(target.value));
  });

  // Marca
  document.getElementById("brand")?.addEventListener("input", ({ target }) => {
    setFieldState("brand", validators.validateBrand(target.value));
  });
};

// ============================================================
// 10. ENVÍO DEL FORMULARIO — Valida todos los campos
// ============================================================

const initFormSubmit = () => {
  document.getElementById("register-form")?.addEventListener("submit", (e) => {
    e.preventDefault();

    // Valida todos los campos al enviar
    const password = document.getElementById("password")?.value ?? "";
    const confirm  = document.getElementById("confirm")?.value  ?? "";

    const results = {
      name:            validators.validateName(document.getElementById("name")?.value ?? ""),
      email:           validators.validateEmail(document.getElementById("email")?.value ?? ""),
      phone:           validators.validatePhone(document.getElementById("phone")?.value ?? ""),
      password:        validators.validatePassword(password),
      confirm:         validators.validateConfirm(confirm, password),
      birthdate:       validators.validateBirthdate(document.getElementById("birthdate")?.value ?? ""),
      url:             validators.validateUrl(document.getElementById("url")?.value ?? ""),
      "instrument-code": validators.validateInstrumentCode(document.getElementById("instrument-code")?.value ?? ""),
      price:           validators.validatePrice(document.getElementById("price")?.value ?? ""),
      brand:           validators.validateBrand(document.getElementById("brand")?.value ?? ""),
    };

    // Aplica estados visuales a todos los campos
    Object.entries(results).forEach(([id, result]) => setFieldState(id, result));

    const allValid = Object.values(results).every(({ isValid }) => isValid);

    const statusEl = document.getElementById("form-status");
    if (allValid) {
      statusEl.className   = "form-status status-success";
      statusEl.textContent = "🎸 ¡Formulario enviado correctamente! Instrumento registrado en el catálogo.";
      statusEl.classList.remove("hidden");
    } else {
      const errorCount = Object.values(results).filter(({ isValid }) => !isValid).length;
      statusEl.className   = "form-status status-error";
      statusEl.textContent = errorMsg`Hay ${errorCount} campo${errorCount !== 1 ? "s" : ""} con errores. Por favor corrígelos antes de enviar.`;
      statusEl.classList.remove("hidden");
    }

    statusEl.scrollIntoView({ behavior: "smooth" });
  });
};

// ============================================================
// 11. DEMO matchAll() con flag /d
// ============================================================

const initMatchAllDemo = () => {
  const btn    = document.getElementById("btn-extract");
  const input  = document.getElementById("text-input");
  const output = document.getElementById("extract-output");

  btn?.addEventListener("click", () => {
    const text    = input?.value ?? "";
    const emails  = extractEmailsFromText(text);

    output.innerHTML = emails.length
      ? emails.map(({ email, start, end }) =>
          `<span class="extract-item">📧 <strong>${email}</strong> <small>(pos: ${start}-${end})</small></span>`
        ).join("")
      : `<span class="extract-empty">No se encontraron emails en el texto.</span>`;
  });
};

// ============================================================
// 12. TEMA
// ============================================================

const initTheme = () => {
  let theme = localStorage.getItem("theme") ?? "dark";
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("btn-theme").textContent = theme === "dark" ? "🌙" : "☀️";

  document.getElementById("btn-theme").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("btn-theme").textContent = theme === "dark" ? "🌙" : "☀️";
    localStorage.setItem("theme", theme);
  });
};

// ============================================================
// BOOTSTRAP
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initValidation();
  initFormSubmit();
  initMatchAllDemo();

  console.log("🎸 Validador de Formularios — Armonía Music Store · Semana 6");
  console.log("📋 Patrones RegExp activos:", Object.keys(patterns));
  console.log("🔍 Demo matchAll() con flag /d (ES2022) disponible");
});