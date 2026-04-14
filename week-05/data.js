// ============================================================
// data.js — Dataset principal de ventas de Armonía Music Store
// Bootcamp JavaScript ES2023 — Semana 5
// Estructura: Ventas (registros) con instrumentos anidados (items)
// ============================================================

// Dataset principal: ventas con instrumentos anidados
export const salesData = [
  {
    id: "VTA-001",
    date: "2025-01-08",
    seller: "Ana Morales",
    branch: "Chapinero",
    instruments: [
      { name: "Guitarra Eléctrica Fender Stratocaster", category: "strings",    brand: "Fender",  price: 3_500_000, qty: 1, discount: 0 },
      { name: "Cuerdas D'Addario EXL110",               category: "accessories",brand: "D'Addario",price: 45_000,   qty: 3, discount: 5 },
    ],
    status: "completed",
  },
  {
    id: "VTA-002",
    date: "2025-01-15",
    seller: "Carlos Ruiz",
    branch: "Usaquén",
    instruments: [
      { name: "Piano Digital Yamaha P-45",               category: "keyboards", brand: "Yamaha", price: 2_800_000, qty: 1, discount: 10 },
    ],
    status: "completed",
  },
  {
    id: "VTA-003",
    date: "2025-02-03",
    seller: "Ana Morales",
    branch: "Chapinero",
    instruments: [
      { name: "Batería Acústica Pearl Export",           category: "percussion",brand: "Pearl",   price: 4_200_000, qty: 1, discount: 0 },
      { name: "Platillo Hi-Hat Zildjian 14\"",           category: "accessories",brand: "Zildjian",price: 680_000,  qty: 1, discount: 0 },
      { name: "Baquetas Vic Firth American Classic",     category: "accessories",brand: "Vic Firth",price: 85_000, qty: 2, discount: 0 },
    ],
    status: "completed",
  },
  {
    id: "VTA-004",
    date: "2025-02-18",
    seller: "Laura Jiménez",
    branch: "Salitre",
    instruments: [
      { name: "Saxofón Alto Yamaha YAS-280",             category: "winds",     brand: "Yamaha",  price: 3_100_000, qty: 1, discount: 5 },
      { name: "Boquilla Vandoren V16",                   category: "accessories",brand: "Vandoren",price: 120_000,  qty: 2, discount: 0 },
    ],
    status: "completed",
  },
  {
    id: "VTA-005",
    date: "2025-03-05",
    seller: "Carlos Ruiz",
    branch: "Usaquén",
    instruments: [
      { name: "Teclado Controlador Arturia MiniLab Mk3", category: "keyboards", brand: "Arturia", price: 680_000,   qty: 2, discount: 0 },
      { name: "Bajo Eléctrico Ibanez GSR200",            category: "strings",   brand: "Ibanez",  price: 1_800_000, qty: 1, discount: 15 },
    ],
    status: "completed",
  },
  {
    id: "VTA-006",
    date: "2025-03-22",
    seller: "Ana Morales",
    branch: "Chapinero",
    instruments: [
      { name: "Violín 4/4 Stentor Student II",           category: "strings",   brand: "Stentor", price: 950_000,   qty: 2, discount: 0 },
      { name: "Arco Violin CodaBow",                     category: "accessories",brand: "CodaBow", price: 380_000,  qty: 2, discount: 0 },
    ],
    status: "completed",
  },
  {
    id: "VTA-007",
    date: "2025-04-10",
    seller: "Laura Jiménez",
    branch: "Salitre",
    instruments: [
      { name: "Trompeta Bach TR300H",                    category: "winds",     brand: "Bach",    price: 2_200_000, qty: 1, discount: 0 },
      { name: "Guitarra Acústica Takamine GD20",         category: "strings",   brand: "Takamine",price: 1_650_000, qty: 1, discount: 10 },
    ],
    status: "completed",
  },
  {
    id: "VTA-008",
    date: "2025-04-28",
    seller: "Carlos Ruiz",
    branch: "Usaquén",
    instruments: [
      { name: "Piano Digital Kawai ES120",               category: "keyboards", brand: "Kawai",   price: 3_900_000, qty: 1, discount: 0 },
      { name: "Soporte de Teclado Hercules KS410B",      category: "accessories",brand: "Hercules",price: 195_000,  qty: 1, discount: 0 },
    ],
    status: "completed",
  },
  {
    id: "VTA-009",
    date: "2025-05-14",
    seller: "Ana Morales",
    branch: "Chapinero",
    instruments: [
      { name: "Guitarra Eléctrica Gibson Les Paul Standard", category: "strings", brand: "Gibson", price: 12_500_000, qty: 1, discount: 0 },
    ],
    status: "completed",
  },
  {
    id: "VTA-010",
    date: "2025-06-02",
    seller: "Laura Jiménez",
    branch: "Salitre",
    instruments: [
      { name: "Batería Electrónica Roland TD-17KV",      category: "percussion",brand: "Roland",  price: 6_800_000, qty: 1, discount: 5 },
      { name: "Pedal Bajo Roland KD-10",                 category: "accessories",brand: "Roland",  price: 580_000,  qty: 1, discount: 5 },
    ],
    status: "completed",
  },
  {
    id: "VTA-011",
    date: "2025-07-19",
    seller: "Carlos Ruiz",
    branch: "Usaquén",
    instruments: [
      { name: "Flauta Traversa Yamaha YFL-222",          category: "winds",     brand: "Yamaha",  price: 1_450_000, qty: 1, discount: 0 },
      { name: "Armónica Hohner Special 20",              category: "winds",     brand: "Hohner",  price: 185_000,   qty: 3, discount: 0 },
      { name: "Cuerdas D'Addario EXL110",                category: "accessories",brand: "D'Addario",price: 45_000,  qty: 5, discount: 10 },
    ],
    status: "completed",
  },
  {
    id: "VTA-012",
    date: "2025-08-07",
    seller: "Ana Morales",
    branch: "Chapinero",
    instruments: [
      { name: "Ukelele Kala KA-C",                       category: "strings",   brand: "Kala",    price: 420_000,   qty: 3, discount: 0 },
      { name: "Sintetizador Korg MiniloguE XD",          category: "keyboards", brand: "Korg",    price: 4_200_000, qty: 1, discount: 8 },
    ],
    status: "completed",
  },
  {
    id: "VTA-013",
    date: "2025-09-23",
    seller: "Laura Jiménez",
    branch: "Salitre",
    instruments: [
      { name: "Cajon Peruano Meinl",                     category: "percussion",brand: "Meinl",   price: 620_000,   qty: 2, discount: 0 },
      { name: "Guitarra Clásica Yamaha CG102",           category: "strings",   brand: "Yamaha",  price: 780_000,   qty: 2, discount: 5 },
    ],
    status: "pending",
  },
  {
    id: "VTA-014",
    date: "2025-10-11",
    seller: "Carlos Ruiz",
    branch: "Usaquén",
    instruments: [
      { name: "Piano de Cola Yamaha C3X",                category: "keyboards", brand: "Yamaha",  price: 85_000_000, qty: 1, discount: 0 },
    ],
    status: "completed",
  },
  {
    id: "VTA-015",
    date: "2025-11-30",
    seller: "Ana Morales",
    branch: "Chapinero",
    instruments: [
      { name: "Guitarra Eléctrica Fender Telecaster",    category: "strings",   brand: "Fender",  price: 4_800_000, qty: 1, discount: 0 },
      { name: "Amplificador Fender Blues Junior IV",     category: "accessories",brand: "Fender",  price: 3_200_000, qty: 1, discount: 10 },
      { name: "Cable Mogami Gold",                       category: "accessories",brand: "Mogami",  price: 145_000,   qty: 2, discount: 0 },
    ],
    status: "completed",
  },
];

// Categorías disponibles en la tienda (named export)
export const CATEGORY_LABELS = {
  strings:     { label: "Cuerdas",    emoji: "🎸" },
  keyboards:   { label: "Teclados",   emoji: "🎹" },
  percussion:  { label: "Percusión",  emoji: "🥁" },
  winds:       { label: "Vientos",    emoji: "🎷" },
  accessories: { label: "Accesorios", emoji: "🎵" },
};

// Vendedores activos (named export)
export const SELLERS = ["Ana Morales", "Carlos Ruiz", "Laura Jiménez"];

// Sucursales (named export)
export const BRANCHES = ["Chapinero", "Usaquén", "Salitre"];