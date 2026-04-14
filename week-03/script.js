// ============================================================
// 🎸 ARMONÍA MUSIC STORE — Sistema de Gestión con POO
// Bootcamp JavaScript ES2023 — Semana 3
// Dominio: Tienda de Instrumentos Musicales (E-Commerce & Retail)
//
// ARQUITECTURA DE CLASES:
//   Instrument (base abstracta)
//     ├── StringInstrument     (cuerdas)
//     ├── KeyboardInstrument   (teclados)
//     ├── PercussionInstrument (percusión)
//     └── WindInstrument       (vientos)
//   Person (base)
//     ├── Customer             (cliente regular)
//     └── StoreManager         (administrador)
//   MusicStore (sistema principal)
//     ├── Sale                 (transacción de venta)
//     └── StockRecord          (historial de stock)
// ============================================================

// ============================================================
// CLASE BASE ABSTRACTA: Instrument
// ============================================================

class Instrument {
  // Campos privados (encapsulación)
  #id;
  #name;
  #active;
  #brand;
  #dateCreated;
  #price;
  #stock;
  #level;
  #description;

  // Static block para configuración del sistema (ES2022)
  static {
    Instrument.LEVELS        = ["beginner", "intermediate", "professional"];
    Instrument.LEVEL_LABELS  = { beginner: "Principiante", intermediate: "Intermedio", professional: "Profesional" };
    Instrument.LEVEL_EMOJIS  = { beginner: "🟢", intermediate: "🟡", professional: "🔴" };
    Instrument.MAX_PRICE     = 50_000_000; // máximo precio permitido
  }

  constructor(name, brand, price, stock, level = "beginner", description = "") {
    // Validaciones en el constructor
    if (new.target === Instrument) {
      throw new Error("Instrument es una clase abstracta y no puede instanciarse directamente.");
    }
    if (!name?.trim())  throw new Error("El nombre del instrumento es obligatorio.");
    if (!brand?.trim()) throw new Error("La marca es obligatoria.");
    if (price < 0)      throw new Error("El precio no puede ser negativo.");
    if (stock < 0)      throw new Error("El stock no puede ser negativo.");

    this.#id          = Date.now() + Math.random(); // ID único
    this.#name        = name.trim();
    this.#brand       = brand.trim();
    this.#active      = stock > 0;
    this.#price       = price;
    this.#stock       = stock;
    this.#level       = Instrument.LEVELS.includes(level) ? level : "beginner";
    this.#description = description.trim();
    this.#dateCreated = new Date().toISOString().split("T")[0];
  }

  // ── Getters ──────────────────────────────────────────────
  get id()          { return this.#id; }
  get name()        { return this.#name; }
  get brand()       { return this.#brand; }
  get isActive()    { return this.#active; }
  get price()       { return this.#price; }
  get stock()       { return this.#stock; }
  get level()       { return this.#level; }
  get description() { return this.#description; }
  get dateCreated() { return this.#dateCreated; }

  // ── Setters con validación ────────────────────────────────
  set name(value) {
    if (!value?.trim()) throw new Error("El nombre no puede estar vacío.");
    this.#name = value.trim();
  }

  set price(value) {
    if (value < 0)                    throw new Error("El precio no puede ser negativo.");
    if (value > Instrument.MAX_PRICE) throw new Error(`El precio no puede superar ${Instrument.MAX_PRICE}.`);
    this.#price = value;
  }

  set stock(value) {
    if (value < 0) throw new Error("El stock no puede ser negativo.");
    this.#stock   = value;
    this.#active  = value > 0; // actualiza activo automáticamente
  }

  set level(value) {
    if (!Instrument.LEVELS.includes(value)) throw new Error(`Nivel inválido. Válidos: ${Instrument.LEVELS.join(", ")}`);
    this.#level = value;
  }

  // ── Métodos de estado ─────────────────────────────────────
  activate()   { this.#active = true; }
  deactivate() { this.#active = false; }

  // ── Método abstracto (debe sobrescribirse) ────────────────
  getInfo() {
    throw new Error(`getInfo() debe ser implementado en la clase ${this.constructor.name}`);
  }

  // ── Método para obtener el tipo de clase ──────────────────
  getType() { return this.constructor.name; }

  // ── Método estático: formatear precio ────────────────────
  static formatPrice(price) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency", currency: "COP", minimumFractionDigits: 0,
    }).format(price);
  }

  // ── Método estático: crear desde un objeto plano ─────────
  static fromObject(obj) {
    const map = { StringInstrument, KeyboardInstrument, PercussionInstrument, WindInstrument };
    const Cls = map[obj.type];
    if (!Cls) throw new Error(`Tipo desconocido: ${obj.type}`);
    return Cls.fromObject(obj);
  }

  // ── Serialización para LocalStorage ──────────────────────
  toJSON() {
    return {
      type:        this.getType(),
      id:          this.#id,
      name:        this.#name,
      brand:       this.#brand,
      active:      this.#active,
      price:       this.#price,
      stock:       this.#stock,
      level:       this.#level,
      description: this.#description,
      dateCreated: this.#dateCreated,
    };
  }
}

// ============================================================
// CLASE DERIVADA 1: StringInstrument (Instrumentos de Cuerda)
// ============================================================

class StringInstrument extends Instrument {
  #numberOfStrings; // propiedad privada específica

  static {
    StringInstrument.EMOJI    = "🎸";
    StringInstrument.CATEGORY = "Cuerdas";
  }

  constructor(name, brand, price, stock, level, description, numberOfStrings = 6) {
    super(name, brand, price, stock, level, description); // llama al padre
    if (numberOfStrings < 1 || numberOfStrings > 12) {
      throw new Error("El número de cuerdas debe estar entre 1 y 12.");
    }
    this.#numberOfStrings = numberOfStrings;
  }

  get numberOfStrings() { return this.#numberOfStrings; }

  // Sobreescritura del método abstracto
  getInfo() {
    return `${StringInstrument.EMOJI} ${this.name} — ${this.brand} | `
      + `${this.#numberOfStrings} cuerdas | `
      + `Nivel: ${Instrument.LEVEL_LABELS[this.level]} | `
      + `${Instrument.formatPrice(this.price)}`;
  }

  // Método específico de la clase
  tune() {
    return `🎵 ${this.name} afinado correctamente en estándar (E-A-D-G-B-E).`;
  }

  toJSON() {
    return { ...super.toJSON(), numberOfStrings: this.#numberOfStrings };
  }

  static fromObject(obj) {
    const inst = new StringInstrument(
      obj.name, obj.brand, obj.price, obj.stock,
      obj.level, obj.description, obj.numberOfStrings ?? 6
    );
    return inst;
  }
}

// ============================================================
// CLASE DERIVADA 2: KeyboardInstrument (Instrumentos de Teclado)
// ============================================================

class KeyboardInstrument extends Instrument {
  #numberOfKeys;
  #isWeighted; // teclas con peso (más realista)

  static {
    KeyboardInstrument.EMOJI    = "🎹";
    KeyboardInstrument.CATEGORY = "Teclados";
  }

  constructor(name, brand, price, stock, level, description, numberOfKeys = 61, isWeighted = false) {
    super(name, brand, price, stock, level, description);
    if (numberOfKeys < 25 || numberOfKeys > 88) {
      throw new Error("El número de teclas debe estar entre 25 y 88.");
    }
    this.#numberOfKeys = numberOfKeys;
    this.#isWeighted   = isWeighted;
  }

  get numberOfKeys() { return this.#numberOfKeys; }
  get isWeighted()   { return this.#isWeighted; }

  getInfo() {
    return `${KeyboardInstrument.EMOJI} ${this.name} — ${this.brand} | `
      + `${this.#numberOfKeys} teclas${this.#isWeighted ? " (pesadas)" : ""} | `
      + `Nivel: ${Instrument.LEVEL_LABELS[this.level]} | `
      + `${Instrument.formatPrice(this.price)}`;
  }

  // Método específico: calcular octavas disponibles
  getOctaves() {
    return Math.floor(this.#numberOfKeys / 12);
  }

  toJSON() {
    return { ...super.toJSON(), numberOfKeys: this.#numberOfKeys, isWeighted: this.#isWeighted };
  }

  static fromObject(obj) {
    return new KeyboardInstrument(
      obj.name, obj.brand, obj.price, obj.stock,
      obj.level, obj.description, obj.numberOfKeys ?? 61, obj.isWeighted ?? false
    );
  }
}

// ============================================================
// CLASE DERIVADA 3: PercussionInstrument (Percusión)
// ============================================================

class PercussionInstrument extends Instrument {
  #numberOfPieces; // piezas del set

  static {
    PercussionInstrument.EMOJI    = "🥁";
    PercussionInstrument.CATEGORY = "Percusión";
  }

  constructor(name, brand, price, stock, level, description, numberOfPieces = 1) {
    super(name, brand, price, stock, level, description);
    if (numberOfPieces < 1) throw new Error("El número de piezas debe ser al menos 1.");
    this.#numberOfPieces = numberOfPieces;
  }

  get numberOfPieces() { return this.#numberOfPieces; }

  getInfo() {
    return `${PercussionInstrument.EMOJI} ${this.name} — ${this.brand} | `
      + `${this.#numberOfPieces} ${this.#numberOfPieces === 1 ? "pieza" : "piezas"} | `
      + `Nivel: ${Instrument.LEVEL_LABELS[this.level]} | `
      + `${Instrument.formatPrice(this.price)}`;
  }

  // Método específico: indica si es un set completo
  isFullSet() {
    return this.#numberOfPieces >= 5;
  }

  toJSON() {
    return { ...super.toJSON(), numberOfPieces: this.#numberOfPieces };
  }

  static fromObject(obj) {
    return new PercussionInstrument(
      obj.name, obj.brand, obj.price, obj.stock,
      obj.level, obj.description, obj.numberOfPieces ?? 1
    );
  }
}

// ============================================================
// CLASE DERIVADA 4: WindInstrument (Vientos)
// ============================================================

class WindInstrument extends Instrument {
  #material; // latón, madera, plástico...

  static {
    WindInstrument.EMOJI    = "🎷";
    WindInstrument.CATEGORY = "Vientos";
    WindInstrument.MATERIALS = ["Latón", "Madera", "Plástico", "Plata", "Mixto"];
  }

  constructor(name, brand, price, stock, level, description, material = "Latón") {
    super(name, brand, price, stock, level, description);
    this.#material = material.trim() || "Latón";
  }

  get material() { return this.#material; }

  getInfo() {
    return `${WindInstrument.EMOJI} ${this.name} — ${this.brand} | `
      + `Material: ${this.#material} | `
      + `Nivel: ${Instrument.LEVEL_LABELS[this.level]} | `
      + `${Instrument.formatPrice(this.price)}`;
  }

  // Método específico
  getWindFamily() {
    const woodMaterials = ["Madera", "Plástico"];
    return woodMaterials.includes(this.#material) ? "Madera" : "Metal";
  }

  toJSON() {
    return { ...super.toJSON(), material: this.#material };
  }

  static fromObject(obj) {
    return new WindInstrument(
      obj.name, obj.brand, obj.price, obj.stock,
      obj.level, obj.description, obj.material ?? "Latón"
    );
  }
}

// ============================================================
// CLASE BASE: Person
// ============================================================

class Person {
  #id;
  #name;
  #email;
  #phone;
  #registrationDate;

  static {
    Person.EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  }

  constructor(name, email, phone = "") {
    if (!name?.trim())  throw new Error("El nombre de la persona es obligatorio.");
    if (!Person.EMAIL_REGEX.test(email)) throw new Error(`Email inválido: ${email}`);

    this.#id               = Date.now() + Math.random();
    this.#name             = name.trim();
    this.#email            = email.toLowerCase().trim();
    this.#phone            = phone.trim();
    this.#registrationDate = new Date().toISOString().split("T")[0];
  }

  get id()               { return this.#id; }
  get name()             { return this.#name; }
  get email()            { return this.#email; }
  get phone()            { return this.#phone; }
  get registrationDate() { return this.#registrationDate; }

  // Setter con validación de email
  set email(value) {
    if (!Person.EMAIL_REGEX.test(value)) throw new Error(`Email inválido: ${value}`);
    this.#email = value.toLowerCase().trim();
  }

  set phone(value) { this.#phone = value.trim(); }

  getRole() { return this.constructor.name; }

  toJSON() {
    return {
      type:             this.getRole(),
      id:               this.#id,
      name:             this.#name,
      email:            this.#email,
      phone:            this.#phone,
      registrationDate: this.#registrationDate,
    };
  }
}

// ============================================================
// CLASE DE ROL 1: Customer (Cliente Regular)
// ============================================================

class Customer extends Person {
  #purchaseHistory; // historial de compras privado
  #loyaltyPoints;

  static {
    Customer.EMOJI           = "👤";
    Customer.POINTS_PER_SALE = 10; // puntos por venta
  }

  constructor(name, email, phone = "") {
    super(name, email, phone); // llama a Person
    this.#purchaseHistory = [];
    this.#loyaltyPoints   = 0;
  }

  get loyaltyPoints()   { return this.#loyaltyPoints; }
  get purchaseHistory() { return [...this.#purchaseHistory]; } // copia inmutable

  // Registrar una compra
  addPurchase(saleId) {
    this.#purchaseHistory.push(saleId);
    this.#loyaltyPoints += Customer.POINTS_PER_SALE;
  }

  // Método específico: descuento según puntos
  getDiscount() {
    if (this.#loyaltyPoints >= 100) return 10; // 10% descuento
    if (this.#loyaltyPoints >= 50)  return 5;  // 5% descuento
    return 0;
  }

  toJSON() {
    return {
      ...super.toJSON(),
      purchaseHistory: this.#purchaseHistory,
      loyaltyPoints:   this.#loyaltyPoints,
    };
  }

  static fromObject(obj) {
    const c = new Customer(obj.name, obj.email, obj.phone ?? "");
    return c;
  }
}

// ============================================================
// CLASE DE ROL 2: StoreManager (Administrador de la Tienda)
// ============================================================

class StoreManager extends Person {
  #permissions; // permisos del administrador
  #department;

  static {
    StoreManager.EMOJI       = "🔑";
    StoreManager.ALL_PERMISSIONS = ["add", "edit", "delete", "reports", "users"];
  }

  constructor(name, email, phone = "", department = "General") {
    super(name, email, phone);
    this.#department  = department.trim();
    this.#permissions = [...StoreManager.ALL_PERMISSIONS]; // todos los permisos
  }

  get department()  { return this.#department; }
  get permissions() { return [...this.#permissions]; }

  hasPermission(perm) { return this.#permissions.includes(perm); }

  toJSON() {
    return {
      ...super.toJSON(),
      department:  this.#department,
      permissions: this.#permissions,
    };
  }

  static fromObject(obj) {
    return new StoreManager(obj.name, obj.email, obj.phone ?? "", obj.department ?? "General");
  }
}

// ============================================================
// CLASE: Sale (Transacción de venta)
// ============================================================

class Sale {
  #id;
  #instrumentId;
  #instrumentName;
  #customerId;
  #customerName;
  #quantity;
  #unitPrice;
  #discount;
  #total;
  #date;

  constructor(instrument, customer, quantity = 1, discount = 0) {
    if (quantity < 1)                   throw new Error("La cantidad debe ser al menos 1.");
    if (discount < 0 || discount > 100) throw new Error("El descuento debe estar entre 0 y 100.");
    if (instrument.stock < quantity)    throw new Error(`Stock insuficiente. Disponible: ${instrument.stock}`);

    this.#id             = Date.now() + Math.random();
    this.#instrumentId   = instrument.id;
    this.#instrumentName = instrument.name;
    this.#customerId     = customer.id;
    this.#customerName   = customer.name;
    this.#quantity       = quantity;
    this.#unitPrice      = instrument.price;
    this.#discount       = discount;
    this.#total          = instrument.price * quantity * (1 - discount / 100);
    this.#date           = new Date().toISOString().split("T")[0];
  }

  get id()             { return this.#id; }
  get instrumentId()   { return this.#instrumentId; }
  get instrumentName() { return this.#instrumentName; }
  get customerId()     { return this.#customerId; }
  get customerName()   { return this.#customerName; }
  get quantity()       { return this.#quantity; }
  get unitPrice()      { return this.#unitPrice; }
  get discount()       { return this.#discount; }
  get total()          { return this.#total; }
  get date()           { return this.#date; }

  getSummary() {
    return `Venta #${String(this.#id).slice(-4)} | ${this.#instrumentName} x${this.#quantity} `
      + `| Cliente: ${this.#customerName} | Total: ${Instrument.formatPrice(this.#total)}`;
  }

  toJSON() {
    return {
      id: this.#id, instrumentId: this.#instrumentId, instrumentName: this.#instrumentName,
      customerId: this.#customerId, customerName: this.#customerName,
      quantity: this.#quantity, unitPrice: this.#unitPrice,
      discount: this.#discount, total: this.#total, date: this.#date,
    };
  }
}

// ============================================================
// CLASE PRINCIPAL: MusicStore (Sistema principal)
// ============================================================

class MusicStore {
  // Campos privados
  #instruments = [];
  #users       = [];
  #sales       = [];
  #name;
  #storageKey;

  // Static block: configuración del sistema (ES2022)
  static {
    MusicStore.VERSION   = "1.0.0";
    MusicStore.MAX_ITEMS = 1_000;
    MusicStore.CONFIG    = {
      storeName:    "Armonía Music Store",
      currency:     "COP",
      maxDiscount:  50, // % máximo de descuento permitido
    };
  }

  constructor(name = "Armonía Music Store") {
    this.#name       = name;
    this.#storageKey = "armonia_poo_store";
    this.#loadFromStorage();
  }

  get name()        { return this.#name; }
  get instruments() { return [...this.#instruments]; }
  get users()       { return [...this.#users]; }
  get sales()       { return [...this.#sales]; }

  // ── CRUD Instrumentos ─────────────────────────────────────

  addInstrument(instrument) {
    if (!(instrument instanceof Instrument)) throw new Error("Solo se pueden agregar instrumentos válidos.");
    if (this.#instruments.length >= MusicStore.MAX_ITEMS) throw new Error("Se alcanzó el límite máximo de instrumentos.");
    this.#instruments = [...this.#instruments, instrument]; // spread inmutable
    this.#saveToStorage();
    return instrument;
  }

  removeInstrument(id) {
    const item = this.findInstrument(id);
    if (!item) throw new Error(`Instrumento con id ${id} no encontrado.`);
    this.#instruments = this.#instruments.filter((i) => i.id !== id); // filter inmutable
    this.#saveToStorage();
    return item;
  }

  findInstrument(id) {
    return this.#instruments.find((i) => i.id === id) ?? null;
  }

  updateInstrument(id, updates) {
    const inst = this.findInstrument(id);
    if (!inst) throw new Error(`Instrumento ${id} no encontrado.`);
    // Aplica updates usando setters (con validación)
    if (updates.name  !== undefined) inst.name  = updates.name;
    if (updates.price !== undefined) inst.price = Number(updates.price);
    if (updates.stock !== undefined) inst.stock = Number(updates.stock);
    if (updates.level !== undefined) inst.level = updates.level;
    this.#saveToStorage();
    return inst;
  }

  // ── CRUD Usuarios ─────────────────────────────────────────

  addUser(user) {
    if (!(user instanceof Person)) throw new Error("Solo se pueden agregar personas válidas.");
    const exists = this.#users.find((u) => u.email === user.email);
    if (exists) throw new Error(`Ya existe un usuario con el email ${user.email}.`);
    this.#users = [...this.#users, user];
    this.#saveToStorage();
    return user;
  }

  removeUser(id) {
    const user = this.findUser(id);
    if (!user) throw new Error(`Usuario ${id} no encontrado.`);
    this.#users = this.#users.filter((u) => u.id !== id);
    this.#saveToStorage();
    return user;
  }

  findUser(id) {
    return this.#users.find((u) => u.id === id) ?? null;
  }

  // ── Ventas ────────────────────────────────────────────────

  registerSale(instrumentId, customerId, quantity = 1, discount = 0) {
    const instrument = this.findInstrument(instrumentId);
    const customer   = this.findUser(customerId);
    if (!instrument) throw new Error("Instrumento no encontrado.");
    if (!customer)   throw new Error("Cliente no encontrado.");

    const sale = new Sale(instrument, customer, quantity, discount);

    // Reducir stock del instrumento (usa el setter con validación)
    instrument.stock = instrument.stock - quantity;

    // Registrar compra en el historial del cliente (solo Customer tiene este método)
    if (customer instanceof Customer) customer.addPurchase(sale.id);

    this.#sales = [...this.#sales, sale];
    this.#saveToStorage();
    return sale;
  }

  // ── Búsqueda y filtrado ───────────────────────────────────

  searchByName(query = "") {
    const q = query.toLowerCase();
    return this.#instruments.filter(
      ({ name, brand }) => name.toLowerCase().includes(q) || brand.toLowerCase().includes(q)
    );
  }

  filterByType(type = "all") {
    return type === "all"
      ? [...this.#instruments]
      : this.#instruments.filter((i) => i.getType() === type);
  }

  filterByStatus(status = "all") {
    if (status === "all") return [...this.#instruments];
    return this.#instruments.filter(({ isActive }) => status === "active" ? isActive : !isActive);
  }

  // ── Estadísticas ──────────────────────────────────────────

  getStats() {
    const instruments = this.#instruments;
    const sales       = this.#sales;

    // reduce para agrupar por tipo
    const byType = instruments.reduce((acc, inst) => {
      const type = inst.getType();
      return { ...acc, [type]: (acc[type] ?? 0) + 1 };
    }, {});

    // reduce para valor total del inventario
    const inventoryValue = instruments.reduce((sum, { price, stock }) => sum + price * stock, 0);

    // reduce para revenue total de ventas
    const totalRevenue = sales.reduce((sum, { total }) => sum + total, 0);

    return {
      totalInstruments: instruments.length,
      activeInstruments: instruments.filter((i) => i.isActive).length,
      inactiveInstruments: instruments.filter((i) => !i.isActive).length,
      totalUsers:        this.#users.length,
      totalSales:        sales.length,
      inventoryValue,
      totalRevenue,
      byType,
      avgPrice: instruments.length > 0
        ? Math.round(instruments.reduce((s, i) => s + i.price, 0) / instruments.length)
        : 0,
    };
  }

  // ── Método estático: instancia desde config ───────────────
  static create(config = {}) {
    return new MusicStore(config.name ?? MusicStore.CONFIG.storeName);
  }

  // ── Persistencia (LocalStorage) ───────────────────────────

  #saveToStorage() {
    const data = {
      instruments: this.#instruments.map((i) => i.toJSON()),
      users:       this.#users.map((u) => u.toJSON()),
      sales:       this.#sales.map((s) => s.toJSON()),
    };
    localStorage.setItem(this.#storageKey, JSON.stringify(data));
  }

  #loadFromStorage() {
    try {
      const raw = localStorage.getItem(this.#storageKey);
      if (!raw) {
        this.#loadInitialData();
        return;
      }
      const { instruments, users, sales } = JSON.parse(raw);

      // Reconstruir instancias desde objetos planos
      this.#instruments = instruments.map((obj) => Instrument.fromObject(obj));
      this.#users       = users.map((obj) => {
        return obj.type === "StoreManager"
          ? StoreManager.fromObject(obj)
          : Customer.fromObject(obj);
      });
      // Las ventas se guardan como objetos planos (no necesitan reconstruirse como clase)
      this.#sales = sales.map((s) => Object.assign(Object.create(null), s));
      // Parchar getSummary y total en ventas cargadas
      this.#sales = sales; // guardadas como JSON plano es suficiente para el render
    } catch {
      this.#loadInitialData();
    }
  }

  #loadInitialData() {
    // Datos iniciales usando las clases
    const s1 = new StringInstrument("Guitarra Eléctrica Fender Stratocaster", "Fender", 3_500_000, 5, "intermediate", "Guitarra de cuerpo sólido con pastillas single-coil", 6);
    const s2 = new StringInstrument("Bajo Eléctrico Ibanez GSR200", "Ibanez", 1_800_000, 0, "beginner", "Bajo de cuerpo sólido, perfecto para principiantes", 4);
    const s3 = new StringInstrument("Violín 4/4 Stentor Student II", "Stentor", 950_000, 6, "beginner", "Violín de estudio con estuche y arco", 4);
    const k1 = new KeyboardInstrument("Piano Digital Yamaha P-45", "Yamaha", 2_800_000, 3, "intermediate", "Piano digital portátil con 88 teclas pesadas", 88, true);
    const k2 = new KeyboardInstrument("Teclado Controlador Arturia MiniLab Mk3", "Arturia", 680_000, 8, "beginner", "Controlador MIDI compacto con 25 teclas", 25, false);
    const p1 = new PercussionInstrument("Batería Acústica Pearl Export", "Pearl", 4_200_000, 2, "intermediate", "Set completo de batería para presentaciones", 5);
    const w1 = new WindInstrument("Saxofón Alto Yamaha YAS-280", "Yamaha", 3_100_000, 4, "beginner", "Saxofón alto de nivel iniciación", "Latón");
    const w2 = new WindInstrument("Trompeta Bach TR300H", "Bach", 2_200_000, 3, "intermediate", "Trompeta en Sib con campana de latón", "Latón");

    this.#instruments = [s1, s2, s3, k1, k2, p1, w1, w2];

    // Usuarios iniciales
    const mgr = new StoreManager("Admin Armonía", "admin@armonia.com", "3001112233", "Dirección");
    const c1  = new Customer("Carlos Pérez", "carlos@email.com", "3101234567");
    const c2  = new Customer("María Torres", "maria@email.com", "3209876543");

    this.#users = [mgr, c1, c2];
    this.#saveToStorage();
  }
}

// ============================================================
// INSTANCIA DEL SISTEMA
// ============================================================

const store = MusicStore.create();

// ============================================================
// ──── CAPA DE INTERFAZ (DOM) ────
// ============================================================

// Helpers de UI
const $ = (id) => document.getElementById(id);
const showToast = (msg) => {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
};

// ── Tema ─────────────────────────────────────────────────────
let currentTheme = localStorage.getItem("theme") ?? "dark";
document.documentElement.setAttribute("data-theme", currentTheme);
$("btn-theme").textContent = currentTheme === "dark" ? "🌙" : "☀️";

$("btn-theme").addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);
  $("btn-theme").textContent = currentTheme === "dark" ? "🌙" : "☀️";
  localStorage.setItem("theme", currentTheme);
});

// ── Versión del sistema ───────────────────────────────────────
$("sys-version").textContent = MusicStore.VERSION;

// ── Tabs ──────────────────────────────────────────────────────
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.add("hidden"));
    btn.classList.add("active");
    $(`tab-${btn.dataset.tab}`).classList.remove("hidden");

    // Actualizar selects de ventas al entrar al tab
    if (btn.dataset.tab === "sales") populateSaleSelects();
    if (btn.dataset.tab === "stats") renderStats();
  });
});

// ── Campos dinámicos del formulario de instrumento ────────────
$("fi-type").addEventListener("change", ({ target }) => {
  $("field-strings").classList.add("hidden");
  $("field-keys").classList.add("hidden");
  $("field-pieces").classList.add("hidden");
  $("field-material").classList.add("hidden");

  const map = {
    StringInstrument:     "field-strings",
    KeyboardInstrument:   "field-keys",
    PercussionInstrument: "field-pieces",
    WindInstrument:       "field-material",
  };
  if (map[target.value]) $(map[target.value]).classList.remove("hidden");
});

// ── RENDER Instrumentos ────────────────────────────────────────

const TYPE_EMOJI = {
  StringInstrument: "🎸", KeyboardInstrument: "🎹",
  PercussionInstrument: "🥁", WindInstrument: "🎷",
};

const renderInstruments = () => {
  const query    = $("search-inst").value;
  const typeFilter   = $("filter-inst-type").value;
  const statusFilter = $("filter-inst-status").value;

  // Aplica filtros encadenando llamadas del sistema
  let list = query ? store.searchByName(query) : store.instruments;
  if (typeFilter   !== "all") list = list.filter((i) => i.getType() === typeFilter);
  if (statusFilter !== "all") list = list.filter((i) => statusFilter === "active" ? i.isActive : !i.isActive);

  $("inst-count").textContent = list.length;

  $("list-instruments").innerHTML = list.length
    ? list.map((inst) => `
        <div class="item-card ${!inst.isActive ? "item-inactive" : ""}" data-id="${inst.id}">
          <div class="item-card-left">
            <span class="item-emoji">${TYPE_EMOJI[inst.getType()] ?? "🎵"}</span>
          </div>
          <div class="item-card-body">
            <div class="item-card-header">
              <h4 class="item-name">${inst.name}</h4>
              <div class="item-badges">
                <span class="badge badge-category">${inst.getType().replace("Instrument", "")}</span>
                <span class="badge ${inst.isActive ? "badge-active" : "badge-inactive"}">
                  ${inst.isActive ? "✅ En stock" : "❌ Agotado"}
                </span>
                <span class="badge priority-${inst.level === "professional" ? "high" : inst.level === "intermediate" ? "medium" : "low"}">
                  ${Instrument.LEVEL_EMOJIS[inst.level]} ${Instrument.LEVEL_LABELS[inst.level]}
                </span>
              </div>
            </div>
            <p class="item-description">${inst.getInfo()}</p>
            <div class="item-meta">
              <span>📦 Stock: ${inst.stock}</span>
              <span>📅 ${inst.dateCreated}</span>
            </div>
          </div>
          <div class="item-card-actions">
            <button class="btn btn-sm btn-edit"   data-id="${inst.id}" title="Editar">✏️</button>
            <button class="btn btn-sm btn-toggle" data-id="${inst.id}" title="Toggle stock">
              ${inst.isActive ? "📤" : "📥"}
            </button>
            <button class="btn btn-sm btn-detail" data-id="${inst.id}" title="Ver detalles">🔍</button>
            <button class="btn btn-sm btn-delete" data-id="${inst.id}" title="Eliminar">🗑️</button>
          </div>
        </div>
      `).join("")
    : `<div class="empty-state">🎵 No se encontraron instrumentos</div>`;

  updateHeaderStats();
};

// ── RENDER Clientes ───────────────────────────────────────────

const renderCustomers = () => {
  const users = store.users;
  $("cust-count").textContent = users.length;

  $("list-customers").innerHTML = users.length
    ? users.map((u) => `
        <div class="item-card" data-uid="${u.id}">
          <div class="item-card-left">
            <span class="item-emoji">${u instanceof StoreManager ? StoreManager.EMOJI : Customer.EMOJI}</span>
          </div>
          <div class="item-card-body">
            <div class="item-card-header">
              <h4 class="item-name">${u.name}</h4>
              <div class="item-badges">
                <span class="badge badge-category">${u.getRole()}</span>
              </div>
            </div>
            <div class="item-meta">
              <span>📧 ${u.email}</span>
              ${u.phone ? `<span>📱 ${u.phone}</span>` : ""}
              <span>📅 ${u.registrationDate}</span>
              ${u instanceof Customer ? `<span>⭐ ${u.loyaltyPoints} puntos</span>` : ""}
            </div>
          </div>
          <div class="item-card-actions">
            <button class="btn btn-sm btn-delete-user" data-uid="${u.id}" title="Eliminar">🗑️</button>
          </div>
        </div>
      `).join("")
    : `<div class="empty-state">👥 No hay usuarios registrados</div>`;
};

// ── RENDER Ventas ─────────────────────────────────────────────

const renderSales = () => {
  const sales = store.sales;
  $("sales-count").textContent = sales.length;

  $("list-sales").innerHTML = sales.length
    ? [...sales].reverse().map((s) => `
        <div class="item-card">
          <div class="item-card-left"><span class="item-emoji">🧾</span></div>
          <div class="item-card-body">
            <div class="item-card-header">
              <h4 class="item-name">${s.instrumentName ?? s.instrumentName}</h4>
              <div class="item-badges">
                <span class="badge badge-active">✅ Completada</span>
              </div>
            </div>
            <div class="item-meta">
              <span>👤 ${s.customerName}</span>
              <span>📦 Cant: ${s.quantity}</span>
              <span>💰 ${Instrument.formatPrice(s.total ?? s.total)}</span>
              ${s.discount > 0 ? `<span>🏷️ Desc: ${s.discount}%</span>` : ""}
              <span>📅 ${s.date}</span>
            </div>
          </div>
        </div>
      `).join("")
    : `<div class="empty-state">🛒 No hay ventas registradas</div>`;
};

// ── RENDER Estadísticas ───────────────────────────────────────

const renderStats = () => {
  const s = store.getStats();
  const typeLabels = {
    StringInstrument: "🎸 Cuerdas", KeyboardInstrument: "🎹 Teclados",
    PercussionInstrument: "🥁 Percusión", WindInstrument: "🎷 Vientos",
  };

  $("stats-container").innerHTML = `
    <div class="stats-grid">
      <div class="stat-card"><span class="stat-icon">🎸</span><span class="stat-value">${s.totalInstruments}</span><span class="stat-label">Total instrumentos</span></div>
      <div class="stat-card"><span class="stat-icon">✅</span><span class="stat-value">${s.activeInstruments}</span><span class="stat-label">En stock</span></div>
      <div class="stat-card"><span class="stat-icon">❌</span><span class="stat-value">${s.inactiveInstruments}</span><span class="stat-label">Agotados</span></div>
      <div class="stat-card"><span class="stat-icon">👥</span><span class="stat-value">${s.totalUsers}</span><span class="stat-label">Usuarios</span></div>
      <div class="stat-card"><span class="stat-icon">🛒</span><span class="stat-value">${s.totalSales}</span><span class="stat-label">Ventas</span></div>
      <div class="stat-card"><span class="stat-icon">💰</span><span class="stat-value">${Instrument.formatPrice(s.inventoryValue)}</span><span class="stat-label">Valor inventario</span></div>
      <div class="stat-card"><span class="stat-icon">💵</span><span class="stat-value">${Instrument.formatPrice(s.totalRevenue)}</span><span class="stat-label">Ingresos ventas</span></div>
      <div class="stat-card"><span class="stat-icon">📊</span><span class="stat-value">${Instrument.formatPrice(s.avgPrice)}</span><span class="stat-label">Precio promedio</span></div>
    </div>
    <h4 class="section-title" style="margin-top:1.5rem">Por tipo de instrumento</h4>
    <div class="stats-grid">
      ${Object.entries(s.byType).map(([type, count]) => `
        <div class="stat-card">
          <span class="stat-icon">${TYPE_EMOJI[type] ?? "🎵"}</span>
          <span class="stat-value">${count}</span>
          <span class="stat-label">${typeLabels[type] ?? type}</span>
        </div>
      `).join("")}
    </div>
  `;
};

// ── Header stats ──────────────────────────────────────────────

const updateHeaderStats = () => {
  const s = store.getStats();
  $("hs-instruments").textContent = s.totalInstruments;
  $("hs-customers").textContent   = s.totalUsers;
  $("hs-sales").textContent       = s.totalSales;
};

// ── Selects de ventas ─────────────────────────────────────────

const populateSaleSelects = () => {
  const inStock = store.instruments.filter((i) => i.isActive);
  $("fs-instrument").innerHTML = `<option value="">Seleccionar instrumento...</option>`
    + inStock.map((i) => `<option value="${i.id}">${TYPE_EMOJI[i.getType()]} ${i.name} (${i.stock} en stock)</option>`).join("");

  $("fs-customer").innerHTML = `<option value="">Seleccionar cliente...</option>`
    + store.users.map((u) => `<option value="${u.id}">${u instanceof StoreManager ? "🔑" : "👤"} ${u.name}</option>`).join("");
};

// ── Modal de detalles ─────────────────────────────────────────

const showDetail = (id) => {
  const inst = store.findInstrument(id);
  if (!inst) return;

  const extraInfo = {
    StringInstrument:     `<p><strong>Cuerdas:</strong> ${inst.numberOfStrings}</p><p>${inst.tune()}</p>`,
    KeyboardInstrument:   `<p><strong>Teclas:</strong> ${inst.numberOfKeys} | <strong>Pesadas:</strong> ${inst.isWeighted ? "Sí" : "No"}</p><p><strong>Octavas:</strong> ${inst.getOctaves()}</p>`,
    PercussionInstrument: `<p><strong>Piezas:</strong> ${inst.numberOfPieces} | <strong>Set completo:</strong> ${inst.isFullSet() ? "✅ Sí" : "❌ No"}</p>`,
    WindInstrument:       `<p><strong>Material:</strong> ${inst.material} | <strong>Familia:</strong> ${inst.getWindFamily()}</p>`,
  };

  $("modal-content").innerHTML = `
    <div style="text-align:center; font-size:3rem; margin-bottom:1rem">${TYPE_EMOJI[inst.getType()]}</div>
    <h3 style="font-family:'Syne',sans-serif; margin-bottom:.5rem">${inst.name}</h3>
    <p style="color:var(--text-sec); margin-bottom:1rem">${inst.description || "Sin descripción"}</p>
    <div class="detail-grid">
      <p><strong>Marca:</strong> ${inst.brand}</p>
      <p><strong>Tipo:</strong> ${inst.getType().replace("Instrument","")}</p>
      <p><strong>Precio:</strong> ${Instrument.formatPrice(inst.price)}</p>
      <p><strong>Stock:</strong> ${inst.stock}</p>
      <p><strong>Nivel:</strong> ${Instrument.LEVEL_EMOJIS[inst.level]} ${Instrument.LEVEL_LABELS[inst.level]}</p>
      <p><strong>Estado:</strong> ${inst.isActive ? "✅ En stock" : "❌ Agotado"}</p>
      ${extraInfo[inst.getType()] ?? ""}
      <p><strong>Creado:</strong> ${inst.dateCreated}</p>
      <p><strong>Clase:</strong> ${inst.getType()}</p>
    </div>
  `;
  $("modal-overlay").classList.remove("hidden");
};

$("modal-close").addEventListener("click", () => $("modal-overlay").classList.add("hidden"));
$("modal-overlay").addEventListener("click", (e) => {
  if (e.target === $("modal-overlay")) $("modal-overlay").classList.add("hidden");
});

// ── Formulario Instrumento ────────────────────────────────────

let editingInstId = null;

$("form-instrument").addEventListener("submit", (e) => {
  e.preventDefault();
  try {
    const type  = $("fi-type").value;
    const name  = $("fi-name").value.trim();
    const brand = $("fi-brand").value.trim();
    const price = Number($("fi-price").value);
    const stock = Number($("fi-stock").value);
    const level = $("fi-level").value;
    const desc  = $("fi-description").value.trim();

    if (editingInstId) {
      // Edición — usa setters del sistema
      store.updateInstrument(editingInstId, { name, price, stock, level });
      showToast(`✏️ "${name}" actualizado`);
      editingInstId = null;
      $("btn-cancel-inst").classList.add("hidden");
      $("form-inst-title").textContent = "➕ Agregar Instrumento";
    } else {
      // Creación — instancia la clase correcta
      const map = { StringInstrument, KeyboardInstrument, PercussionInstrument, WindInstrument };
      const Cls = map[type];
      if (!Cls) { showToast("❌ Selecciona un tipo"); return; }

      const extras = {
        StringInstrument:     [Number($("fi-strings").value) || 6],
        KeyboardInstrument:   [Number($("fi-keys").value) || 61, false],
        PercussionInstrument: [Number($("fi-pieces").value) || 1],
        WindInstrument:       [$("fi-material").value || "Latón"],
      };

      const inst = new Cls(name, brand, price, stock, level, desc, ...extras[type]);
      store.addInstrument(inst);
      showToast(`🎸 "${name}" agregado al catálogo`);
    }

    $("form-instrument").reset();
    renderInstruments();
  } catch (err) {
    showToast(`❌ ${err.message}`);
  }
});

$("btn-cancel-inst").addEventListener("click", () => {
  editingInstId = null;
  $("form-instrument").reset();
  $("btn-cancel-inst").classList.add("hidden");
  $("form-inst-title").textContent = "➕ Agregar Instrumento";
});

// ── Acciones en lista instrumentos ───────────────────────────

$("list-instruments").addEventListener("click", ({ target }) => {
  const btn = target.closest("[data-id]");
  if (!btn) return;
  const id = Number(btn.dataset.id);

  if (btn.classList.contains("btn-edit")) {
    const inst = store.findInstrument(id);
    if (!inst) return;
    editingInstId = id;
    $("fi-name").value        = inst.name;
    $("fi-brand").value       = inst.brand;
    $("fi-price").value       = inst.price;
    $("fi-stock").value       = inst.stock;
    $("fi-level").value       = inst.level;
    $("fi-description").value = inst.description;
    $("fi-type").value        = inst.getType();
    $("fi-type").dispatchEvent(new Event("change"));
    $("btn-cancel-inst").classList.remove("hidden");
    $("form-inst-title").textContent = "✏️ Editar Instrumento";
    document.getElementById("form-instrument-card").scrollIntoView({ behavior: "smooth" });

  } else if (btn.classList.contains("btn-toggle")) {
    const inst = store.findInstrument(id);
    if (!inst) return;
    inst.isActive ? inst.deactivate() : inst.activate();
    // Forzar guardado
    store.updateInstrument(id, { stock: inst.isActive ? 1 : 0 });
    showToast(`${inst.isActive ? "✅ En stock" : "❌ Agotado"}: ${inst.name}`);
    renderInstruments();

  } else if (btn.classList.contains("btn-detail")) {
    showDetail(id);

  } else if (btn.classList.contains("btn-delete")) {
    const inst = store.findInstrument(id);
    if (confirm(`¿Eliminar "${inst?.name}"?`)) {
      try {
        store.removeInstrument(id);
        showToast(`🗑️ "${inst?.name}" eliminado`);
        renderInstruments();
      } catch (err) { showToast(`❌ ${err.message}`); }
    }
  }
});

// ── Filtros instrumentos ──────────────────────────────────────
$("search-inst").addEventListener("input", () => renderInstruments());
$("filter-inst-type").addEventListener("change", () => renderInstruments());
$("filter-inst-status").addEventListener("change", () => renderInstruments());

// ── Formulario Cliente ────────────────────────────────────────

$("form-customer").addEventListener("submit", (e) => {
  e.preventDefault();
  try {
    const name  = $("fc-name").value.trim();
    const email = $("fc-email").value.trim();
    const phone = $("fc-phone").value.trim();
    const role  = $("fc-role").value;

    const user = role === "StoreManager"
      ? new StoreManager(name, email, phone)
      : new Customer(name, email, phone);

    store.addUser(user);
    showToast(`👤 "${name}" registrado`);
    $("form-customer").reset();
    renderCustomers();
  } catch (err) {
    showToast(`❌ ${err.message}`);
  }
});

// ── Eliminar usuario ──────────────────────────────────────────

$("list-customers").addEventListener("click", ({ target }) => {
  const btn = target.closest("[data-uid]");
  if (!btn?.classList.contains("btn-delete-user")) return;
  const id   = Number(btn.dataset.uid);
  const user = store.findUser(id);
  if (confirm(`¿Eliminar a "${user?.name}"?`)) {
    try {
      store.removeUser(id);
      showToast(`🗑️ "${user?.name}" eliminado`);
      renderCustomers();
    } catch (err) { showToast(`❌ ${err.message}`); }
  }
});

// ── Formulario Venta ──────────────────────────────────────────

$("form-sale").addEventListener("submit", (e) => {
  e.preventDefault();
  try {
    const instrumentId = Number($("fs-instrument").value);
    const customerId   = Number($("fs-customer").value);
    const quantity     = Number($("fs-quantity").value);
    const discount     = Number($("fs-discount").value);

    const sale = store.registerSale(instrumentId, customerId, quantity, discount);
    showToast(`✅ Venta registrada: ${Instrument.formatPrice(sale.total)}`);
    $("form-sale").reset();
    populateSaleSelects();
    renderSales();
    renderInstruments(); // actualizar stock
  } catch (err) {
    showToast(`❌ ${err.message}`);
  }
});

// ── Render inicial ────────────────────────────────────────────
renderInstruments();
renderCustomers();
populateSaleSelects();

console.log(`🎸 ${store.name} — Sistema POO v${MusicStore.VERSION} cargado`);
console.log(`📦 Clases: Instrument → StringInstrument, KeyboardInstrument, PercussionInstrument, WindInstrument`);
console.log(`👥 Clases: Person → Customer, StoreManager`);
console.log(`🏪 Sistema: MusicStore | Transacciones: Sale`);