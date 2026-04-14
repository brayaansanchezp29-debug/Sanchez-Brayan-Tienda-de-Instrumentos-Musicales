# 🎸 Sistema de Gestión con POO — Armonía Music Store

## 📋 Información

- **Nombre**: Brayan Alejandro sanchez Pedroza
- **Fecha**: Marzo 2026
- **Dominio Asignado**: Tienda de Instrumentos Musicales
- **Semana**: 03 — Clases y Programación Orientada a Objetos

## 🎯 Descripción

Sistema completo de gestión para **Armonía Music Store** implementado con POO ES2023. Permite gestionar el catálogo de instrumentos con una jerarquía de clases real, registrar clientes con diferentes roles, y procesar ventas con validaciones en cada capa.

---

## 🏗 Diagrama de Clases

```
Instrument (clase base abstracta)
│  Campos privados: #id, #name, #brand, #active, #price,
│                   #stock, #level, #description, #dateCreated
│  Static block: LEVELS, LEVEL_LABELS, MAX_PRICE
│  Getters: id, name, brand, isActive, price, stock, level, description, dateCreated
│  Setters (con validación): name, price, stock, level
│  Métodos: activate(), deactivate(), getType(), getInfo()★, toJSON()
│  Métodos estáticos: formatPrice(), fromObject(), create()
│
├── StringInstrument       extends Instrument
│     #numberOfStrings
│     Métodos: getInfo(), tune()
│
├── KeyboardInstrument     extends Instrument
│     #numberOfKeys, #isWeighted
│     Métodos: getInfo(), getOctaves()
│
├── PercussionInstrument   extends Instrument
│     #numberOfPieces
│     Métodos: getInfo(), isFullSet()
│
└── WindInstrument         extends Instrument
      #material
      Métodos: getInfo(), getWindFamily()

Person (clase base)
│  Campos privados: #id, #name, #email, #phone, #registrationDate
│  Static block: EMAIL_REGEX
│  Getters: id, name, email, phone, registrationDate
│  Setters (con validación): email, phone
│  Métodos: getRole(), toJSON()
│
├── Customer               extends Person
│     #purchaseHistory, #loyaltyPoints
│     Static block: EMOJI, POINTS_PER_SALE
│     Métodos: addPurchase(), getDiscount()
│
└── StoreManager           extends Person
      #permissions, #department
      Static block: EMOJI, ALL_PERMISSIONS
      Métodos: hasPermission()

Sale (transacción)
│  Campos privados: #id, #instrumentId, #instrumentName,
│                   #customerId, #customerName, #quantity,
│                   #unitPrice, #discount, #total, #date
│  Getters: todos los campos
│  Métodos: getSummary(), toJSON()

MusicStore (sistema principal)
│  Campos privados: #instruments[], #users[], #sales[], #name, #storageKey
│  Static block: VERSION, MAX_ITEMS, CONFIG
│  Métodos CRUD: addInstrument, removeInstrument, findInstrument, updateInstrument
│  Métodos CRUD: addUser, removeUser, findUser
│  Métodos ventas: registerSale()
│  Búsqueda: searchByName(), filterByType(), filterByStatus()
│  Estadísticas: getStats()
│  Persistencia: #saveToStorage(), #loadFromStorage()
│  Método estático: create()
```

---

## 📚 Conceptos POO ES2023 Aplicados

- [x] **Clases ES2023** — `class Instrument`, `class Person`, `class MusicStore`, `class Sale`
- [x] **Clase abstracta** — `Instrument` lanza error si se instancia directamente (`new.target`)
- [x] **Herencia** — `extends` en las 4 subclases de instrumento y 2 de persona
- [x] **`super()`** — Llamada al constructor padre en todas las subclases
- [x] **Sobrescritura de métodos** — `getInfo()` implementado distinto en cada subclase
- [x] **Campos privados `#`** — Todos los datos internos son privados
- [x] **Getters** — Acceso de solo lectura a todos los campos privados
- [x] **Setters con validación** — `price`, `stock`, `level`, `email` validan antes de asignar
- [x] **Static blocks** — Configuración estática en `Instrument`, `Person`, `MusicStore`
- [x] **Métodos estáticos** — `formatPrice()`, `fromObject()`, `create()`
- [x] **`instanceof`** — Verificación de tipo en `addInstrument`, `addUser`, render
- [x] **`this.constructor.name`** — `getType()` retorna nombre de la clase actual
- [x] **`new.target`** — Protección de clase abstracta en `Instrument`
- [x] **Encapsulación** — Todo el estado de `MusicStore` es privado, solo expuesto por getters
- [x] **Polimorfismo** — Cada subclase implementa `getInfo()` de forma diferente

## 🚀 Cómo Ejecutar

1. Abrir la carpeta en VS Code
2. Click derecho en `index.html` → **Open with Live Server**

## ✅ Funcionalidades

- [x] Catálogo de instrumentos con 4 tipos (subclases)
- [x] Formulario dinámico según tipo de instrumento
- [x] Modal de detalles con info específica de cada subclase
- [x] CRUD completo de instrumentos
- [x] Registro de clientes (Customer y StoreManager)
- [x] Sistema de ventas con validación de stock
- [x] Estadísticas del sistema con reduce
- [x] Persistencia en LocalStorage
- [x] Toggle tema claro / oscuro

## 📸 Screenshots

> Agregar capturas de pantalla aquí.

## 🎯 Autoevaluación

| Criterio | Peso | Estimado |
|---|---|---|
| Clases y Herencia (base abstracta, 3+ derivadas, extends/super, sobrescritura) | 40 pts | 40 |
| Encapsulación (getters, setters con validación, static blocks, métodos estáticos) | 30 pts | 30 |
| Características Modernas (DOM, integración) | 30 pts | 30 |
| **Total** | **100 pts** | **100** |