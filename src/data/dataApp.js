// src/data/dataApp.js
// Modelo de datos unificado para BALANCEA.
// No modifica data.js ni componentes existentes.
// JavaScript puro, sin dependencias.

// ============================================================
// 1. USUARIOS
// ============================================================
export const users = [
  {
    id: "user_1",
    name: "Luciano",
    email: "usuario@email.com",
    currency: "ARS",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
];

// ============================================================
// 2. CUENTAS
// ============================================================
export const accounts = [
  {
    id: "acc_cuenta_sueldo",
    userId: "user_1",
    name: "Cuenta sueldo",
    type: "bank",
    institution: "Banco Nación",
    currency: "ARS",
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "acc_mercado_pago",
    userId: "user_1",
    name: "Mercado Pago",
    type: "wallet",
    institution: "Mercado Pago",
    currency: "ARS",
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "acc_uala",
    userId: "user_1",
    name: "Ualá",
    type: "wallet",
    institution: "Ualá",
    currency: "ARS",
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "acc_efectivo",
    userId: "user_1",
    name: "Efectivo",
    type: "cash",
    institution: "",
    currency: "ARS",
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "acc_visa_platinum",
    userId: "user_1",
    name: "Visa Platinum",
    type: "credit_card",
    institution: "Banco Nación",
    currency: "ARS",
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "acc_mastercard_gold",
    userId: "user_1",
    name: "Mastercard Gold",
    type: "credit_card",
    institution: "Banco Galicia",
    currency: "ARS",
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "acc_cuenta_ahorro",
    userId: "user_1",
    name: "Cuenta de ahorro",
    type: "savings",
    institution: "Banco Nación",
    currency: "ARS",
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "acc_brubank",
    userId: "user_1",
    name: "Brubank",
    type: "bank",
    institution: "Brubank",
    currency: "ARS",
    active: false,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
];

// ============================================================
// 3. CATEGORÍAS (única fuente de verdad)
// ============================================================
export const categories = [
  // --- Egresos ---
  {
    id: "cat_food",
    userId: "user_1",
    name: "Alimentación",
    type: "expense",
    icon: "utensils",
    color: "#6366F1",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_housing",
    userId: "user_1",
    name: "Vivienda",
    type: "expense",
    icon: "home",
    color: "#10B981",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_transport",
    userId: "user_1",
    name: "Transporte",
    type: "expense",
    icon: "car",
    color: "#F59E0B",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_entertainment",
    userId: "user_1",
    name: "Entretenimiento",
    type: "expense",
    icon: "film",
    color: "#EC4899",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_services",
    userId: "user_1",
    name: "Servicios",
    type: "expense",
    icon: "zap",
    color: "#0EA5E9",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_health",
    userId: "user_1",
    name: "Salud",
    type: "expense",
    icon: "heart-pulse",
    color: "#EF4444",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_clothing",
    userId: "user_1",
    name: "Indumentaria",
    type: "expense",
    icon: "shirt",
    color: "#A855F7",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_education",
    userId: "user_1",
    name: "Educación",
    type: "expense",
    icon: "graduation-cap",
    color: "#14B8A6",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_other_expense",
    userId: "user_1",
    name: "Otros gastos",
    type: "expense",
    icon: "ellipsis",
    color: "#94A3B8",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_pets",
    userId: "user_1",
    name: "Mascotas",
    type: "expense",
    icon: "paw-print",
    color: "#84CC16",
    active: false,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },

  // --- Ingresos ---
  {
    id: "cat_salary",
    userId: "user_1",
    name: "Salario",
    type: "income",
    icon: "briefcase",
    color: "#10B981",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_sales",
    userId: "user_1",
    name: "Ventas",
    type: "income",
    icon: "store",
    color: "#0EA5E9",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_loans",
    userId: "user_1",
    name: "Préstamos",
    type: "income",
    icon: "landmark",
    color: "#8B5CF6",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_other_income",
    userId: "user_1",
    name: "Otros ingresos",
    type: "income",
    icon: "coins",
    color: "#94A3B8",
    active: true,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "cat_investments",
    userId: "user_1",
    name: "Inversiones",
    type: "income",
    icon: "trending-up",
    color: "#F59E0B",
    active: false,
    isDefault: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
];

// ============================================================
// 4. COMPRAS FINANCIADAS (sin transacción por el total)
// ============================================================
export const financedPurchases = [
  {
    id: "fp_notebook",
    userId: "user_1",
    description: "Notebook Lenovo IdeaPad",
    totalAmount: 600000,
    installmentCount: 6,
    purchaseDate: "2026-11-10",
    categoryId: "cat_other_expense",
    accountId: "acc_visa_platinum",
    merchant: "Lenovo Store",
    status: "active",
    createdAt: "2026-11-10T00:00:00.000Z",
    updatedAt: "2026-11-10T00:00:00.000Z",
  },
];

// ============================================================
// 5. MOVIMIENTOS
// amount siempre positivo. type define income / expense / transfer.
// Para transfer: accountId = origen, transferAccountId = destino, categoryId = null.
// Para cuotas: financedPurchaseId + installmentNumber + installmentTotal.
// ============================================================
export const transactions = [
  // ---------- Noviembre 2026 ----------
  {
    id: "tx_001",
    userId: "user_1",
    type: "expense",
    description: "Compra en supermercado",
    amount: 45000,
    date: "2026-11-22",
    categoryId: "cat_food",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Tarjeta de débito",
    merchant: "Coto",
    status: "completed",
    notes: "",
    createdAt: "2026-11-22T10:00:00.000Z",
    updatedAt: "2026-11-22T10:00:00.000Z",
  },
  {
    id: "tx_002",
    userId: "user_1",
    type: "income",
    description: "Sueldo mensual",
    amount: 850000,
    date: "2026-11-21",
    categoryId: "cat_salary",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Transferencia",
    merchant: "Empresa S.A.",
    status: "completed",
    notes: "",
    createdAt: "2026-11-21T09:00:00.000Z",
    updatedAt: "2026-11-21T09:00:00.000Z",
  },
  {
    id: "tx_003",
    userId: "user_1",
    type: "expense",
    description: "Combustible",
    amount: 32000,
    date: "2026-11-29",
    categoryId: "cat_transport",
    accountId: "acc_visa_platinum",
    paymentMethod: "Tarjeta de crédito",
    merchant: "YPF",
    status: "completed",
    notes: "",
    createdAt: "2026-11-29T18:00:00.000Z",
    updatedAt: "2026-11-29T18:00:00.000Z",
  },
  {
    id: "tx_004",
    userId: "user_1",
    type: "expense",
    description: "Suscripción Netflix",
    amount: 12500,
    date: "2026-11-19",
    categoryId: "cat_entertainment",
    accountId: "acc_visa_platinum",
    paymentMethod: "Débito automático",
    merchant: "Netflix",
    status: "completed",
    notes: "",
    createdAt: "2026-11-19T08:00:00.000Z",
    updatedAt: "2026-11-19T08:00:00.000Z",
  },
  {
    id: "tx_005",
    userId: "user_1",
    type: "expense",
    description: "Pago de alquiler",
    amount: 155000,
    date: "2026-11-18",
    categoryId: "cat_housing",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Transferencia",
    merchant: "Inmobiliaria Rivadavia",
    status: "completed",
    notes: "",
    createdAt: "2026-11-18T11:00:00.000Z",
    updatedAt: "2026-11-18T11:00:00.000Z",
  },
  {
    id: "tx_006",
    userId: "user_1",
    type: "expense",
    description: "Recarga SUBE",
    amount: 8000,
    date: "2026-11-17",
    categoryId: "cat_transport",
    accountId: "acc_mercado_pago",
    paymentMethod: "Billetera virtual",
    merchant: "SUBE",
    status: "completed",
    notes: "",
    createdAt: "2026-11-17T12:00:00.000Z",
    updatedAt: "2026-11-17T12:00:00.000Z",
  },
  {
    id: "tx_007",
    userId: "user_1",
    type: "expense",
    description: "Farmacia",
    amount: 18500,
    date: "2026-11-16",
    categoryId: "cat_health",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Tarjeta de débito",
    merchant: "Farmacity",
    status: "completed",
    notes: "",
    createdAt: "2026-11-16T16:00:00.000Z",
    updatedAt: "2026-11-16T16:00:00.000Z",
  },
  {
    id: "tx_008",
    userId: "user_1",
    type: "expense",
    description: "Cena restaurante",
    amount: 28000,
    date: "2026-11-15",
    categoryId: "cat_food",
    accountId: "acc_mastercard_gold",
    paymentMethod: "Tarjeta de crédito",
    merchant: "La Parrilla de Tomás",
    status: "completed",
    notes: "",
    createdAt: "2026-11-15T22:00:00.000Z",
    updatedAt: "2026-11-15T22:00:00.000Z",
  },
  {
    id: "tx_009",
    userId: "user_1",
    type: "expense",
    description: "Factura de luz",
    amount: 21500,
    date: "2026-11-14",
    categoryId: "cat_services",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Débito automático",
    merchant: "Edesur",
    status: "completed",
    notes: "",
    createdAt: "2026-11-14T07:00:00.000Z",
    updatedAt: "2026-11-14T07:00:00.000Z",
  },
  {
    id: "tx_010",
    userId: "user_1",
    type: "expense",
    description: "Internet fibra óptica",
    amount: 12500,
    date: "2026-11-13",
    categoryId: "cat_services",
    accountId: "acc_visa_platinum",
    paymentMethod: "Débito automático",
    merchant: "Fibertel",
    status: "completed",
    notes: "",
    createdAt: "2026-11-13T07:00:00.000Z",
    updatedAt: "2026-11-13T07:00:00.000Z",
  },
  {
    id: "tx_011",
    userId: "user_1",
    type: "expense",
    description: "Curso online de finanzas",
    amount: 20000,
    date: "2026-11-12",
    categoryId: "cat_education",
    accountId: "acc_visa_platinum",
    paymentMethod: "Tarjeta de crédito",
    merchant: "Platzi",
    status: "completed",
    notes: "",
    createdAt: "2026-11-12T15:00:00.000Z",
    updatedAt: "2026-11-12T15:00:00.000Z",
  },
  {
    id: "tx_012",
    userId: "user_1",
    type: "expense",
    description: "Zapatillas running",
    amount: 25000,
    date: "2026-11-11",
    categoryId: "cat_clothing",
    accountId: "acc_mastercard_gold",
    paymentMethod: "Tarjeta de crédito",
    merchant: "Nike Store",
    status: "completed",
    notes: "",
    createdAt: "2026-11-11T14:00:00.000Z",
    updatedAt: "2026-11-11T14:00:00.000Z",
  },
  {
    id: "tx_013",
    userId: "user_1",
    type: "expense",
    description: "Spotify Premium",
    amount: 6500,
    date: "2026-11-10",
    categoryId: "cat_entertainment",
    accountId: "acc_visa_platinum",
    paymentMethod: "Débito automático",
    merchant: "Spotify",
    status: "completed",
    notes: "",
    createdAt: "2026-11-10T08:00:00.000Z",
    updatedAt: "2026-11-10T08:00:00.000Z",
  },
  {
    id: "tx_014",
    userId: "user_1",
    type: "expense",
    description: "Verdulería del barrio",
    amount: 9500,
    date: "2026-11-08",
    categoryId: "cat_food",
    accountId: "acc_efectivo",
    paymentMethod: "Efectivo",
    merchant: "Verdulería El Sol",
    status: "completed",
    notes: "",
    createdAt: "2026-11-08T10:00:00.000Z",
    updatedAt: "2026-11-08T10:00:00.000Z",
  },
  {
    id: "tx_015",
    userId: "user_1",
    type: "expense",
    description: "Nafta",
    amount: 28000,
    date: "2026-11-07",
    categoryId: "cat_transport",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Tarjeta de débito",
    merchant: "Shell",
    status: "completed",
    notes: "",
    createdAt: "2026-11-07T18:00:00.000Z",
    updatedAt: "2026-11-07T18:00:00.000Z",
  },
  {
    id: "tx_016",
    userId: "user_1",
    type: "expense",
    description: "Entradas de cine",
    amount: 18000,
    date: "2026-11-06",
    categoryId: "cat_entertainment",
    accountId: "acc_mercado_pago",
    paymentMethod: "Billetera virtual",
    merchant: "Cinemark",
    status: "completed",
    notes: "",
    createdAt: "2026-11-06T21:00:00.000Z",
    updatedAt: "2026-11-06T21:00:00.000Z",
  },
  {
    id: "tx_017",
    userId: "user_1",
    type: "expense",
    description: "Prepaga médica",
    amount: 13500,
    date: "2026-11-05",
    categoryId: "cat_health",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Débito automático",
    merchant: "OSDE",
    status: "completed",
    notes: "",
    createdAt: "2026-11-05T07:00:00.000Z",
    updatedAt: "2026-11-05T07:00:00.000Z",
  },
  {
    id: "tx_018",
    userId: "user_1",
    type: "expense",
    description: "Supermercado semanal",
    amount: 38500,
    date: "2026-11-04",
    categoryId: "cat_food",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Tarjeta de débito",
    merchant: "Día",
    status: "completed",
    notes: "",
    createdAt: "2026-11-04T19:00:00.000Z",
    updatedAt: "2026-11-04T19:00:00.000Z",
  },
  {
    id: "tx_019",
    userId: "user_1",
    type: "expense",
    description: "Viaje en Uber",
    amount: 6500,
    date: "2026-11-03",
    categoryId: "cat_transport",
    accountId: "acc_mercado_pago",
    paymentMethod: "Billetera virtual",
    merchant: "Uber",
    status: "completed",
    notes: "",
    createdAt: "2026-11-03T09:00:00.000Z",
    updatedAt: "2026-11-03T09:00:00.000Z",
  },
  {
    id: "tx_020",
    userId: "user_1",
    type: "expense",
    description: "Cafetería",
    amount: 4200,
    date: "2026-11-02",
    categoryId: "cat_food",
    accountId: "acc_mercado_pago",
    paymentMethod: "Billetera virtual",
    merchant: "Starbucks",
    status: "completed",
    notes: "",
    createdAt: "2026-11-02T17:00:00.000Z",
    updatedAt: "2026-11-02T17:00:00.000Z",
  },
  {
    id: "tx_021",
    userId: "user_1",
    type: "expense",
    description: "Cuota del gimnasio",
    amount: 12000,
    date: "2026-11-01",
    categoryId: "cat_other_expense",
    accountId: "acc_visa_platinum",
    paymentMethod: "Débito automático",
    merchant: "Smart Fit",
    status: "completed",
    notes: "",
    createdAt: "2026-11-01T07:00:00.000Z",
    updatedAt: "2026-11-01T07:00:00.000Z",
  },

  // Cuota 1/6 notebook
  {
    id: "tx_022",
    userId: "user_1",
    type: "expense",
    description: "Notebook Lenovo - Cuota 1/6",
    amount: 100000,
    date: "2026-11-15",
    categoryId: "cat_other_expense",
    accountId: "acc_visa_platinum",
    paymentMethod: "Tarjeta de crédito",
    merchant: "Lenovo Store",
    status: "completed",
    notes: "",
    financedPurchaseId: "fp_notebook",
    installmentNumber: 1,
    installmentTotal: 6,
    createdAt: "2026-11-15T12:00:00.000Z",
    updatedAt: "2026-11-15T12:00:00.000Z",
  },

  // Gasto pendiente (para probar status)
  {
    id: "tx_023",
    userId: "user_1",
    type: "expense",
    description: "Gas Natural - pendiente",
    amount: 15000,
    date: "2026-11-30",
    categoryId: "cat_services",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Débito automático",
    merchant: "Gas Natural",
    status: "pending",
    notes: "",
    createdAt: "2026-11-28T10:00:00.000Z",
    updatedAt: "2026-11-28T10:00:00.000Z",
  },

  // Transferencia a ahorro
  {
    id: "tx_024",
    userId: "user_1",
    type: "transfer",
    description: "Transferencia a cuenta de ahorro",
    amount: 100000,
    date: "2026-11-25",
    categoryId: null,
    accountId: "acc_cuenta_sueldo",
    transferAccountId: "acc_cuenta_ahorro",
    paymentMethod: "Home banking",
    merchant: "Banco Nación",
    status: "completed",
    notes: "",
    createdAt: "2026-11-25T10:00:00.000Z",
    updatedAt: "2026-11-25T10:00:00.000Z",
  },

  // ---------- Octubre 2026 ----------
  {
    id: "tx_025",
    userId: "user_1",
    type: "income",
    description: "Sueldo mensual",
    amount: 758000,
    date: "2026-10-21",
    categoryId: "cat_salary",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Transferencia",
    merchant: "Empresa S.A.",
    status: "completed",
    notes: "",
    createdAt: "2026-10-21T09:00:00.000Z",
    updatedAt: "2026-10-21T09:00:00.000Z",
  },
  {
    id: "tx_026",
    userId: "user_1",
    type: "expense",
    description: "Pago de alquiler",
    amount: 155000,
    date: "2026-10-18",
    categoryId: "cat_housing",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Transferencia",
    merchant: "Inmobiliaria Rivadavia",
    status: "completed",
    notes: "",
    createdAt: "2026-10-18T11:00:00.000Z",
    updatedAt: "2026-10-18T11:00:00.000Z",
  },
  {
    id: "tx_027",
    userId: "user_1",
    type: "expense",
    description: "Compra grande en supermercado",
    amount: 52000,
    date: "2026-10-15",
    categoryId: "cat_food",
    accountId: "acc_visa_platinum",
    paymentMethod: "Tarjeta de crédito",
    merchant: "Jumbo",
    status: "completed",
    notes: "",
    createdAt: "2026-10-15T18:00:00.000Z",
    updatedAt: "2026-10-15T18:00:00.000Z",
  },
  {
    id: "tx_028",
    userId: "user_1",
    type: "expense",
    description: "Seguro del auto",
    amount: 38000,
    date: "2026-10-10",
    categoryId: "cat_transport",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Débito automático",
    merchant: "La Caja",
    status: "completed",
    notes: "",
    createdAt: "2026-10-10T07:00:00.000Z",
    updatedAt: "2026-10-10T07:00:00.000Z",
  },
  {
    id: "tx_029",
    userId: "user_1",
    type: "expense",
    description: "Regalo de cumpleaños",
    amount: 22000,
    date: "2026-10-07",
    categoryId: "cat_other_expense",
    accountId: "acc_mastercard_gold",
    paymentMethod: "Tarjeta de crédito",
    merchant: "Falabella",
    status: "completed",
    notes: "",
    createdAt: "2026-10-07T16:00:00.000Z",
    updatedAt: "2026-10-07T16:00:00.000Z",
  },
  {
    id: "tx_030",
    userId: "user_1",
    type: "expense",
    description: "Reparación del auto",
    amount: 95000,
    date: "2026-10-03",
    categoryId: "cat_transport",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Transferencia",
    merchant: "Taller Mecánico López",
    status: "completed",
    notes: "",
    createdAt: "2026-10-03T12:00:00.000Z",
    updatedAt: "2026-10-03T12:00:00.000Z",
  },
  {
    id: "tx_031",
    userId: "user_1",
    type: "expense",
    description: "Cena aniversario",
    amount: 42000,
    date: "2026-10-02",
    categoryId: "cat_food",
    accountId: "acc_visa_platinum",
    paymentMethod: "Tarjeta de crédito",
    merchant: "Restaurante Osaka",
    status: "completed",
    notes: "",
    createdAt: "2026-10-02T22:00:00.000Z",
    updatedAt: "2026-10-02T22:00:00.000Z",
  },
  {
    id: "tx_032",
    userId: "user_1",
    type: "income",
    description: "Reintegro de gastos laborales",
    amount: 35000,
    date: "2026-10-01",
    categoryId: "cat_salary",
    accountId: "acc_cuenta_sueldo",
    paymentMethod: "Transferencia",
    merchant: "Empresa S.A.",
    status: "completed",
    notes: "",
    createdAt: "2026-10-01T10:00:00.000Z",
    updatedAt: "2026-10-01T10:00:00.000Z",
  },
  {
    id: "tx_033",
    userId: "user_1",
    type: "transfer",
    description: "Transferencia a plazo fijo",
    amount: 100000,
    date: "2026-10-01",
    categoryId: null,
    accountId: "acc_cuenta_sueldo",
    transferAccountId: "acc_cuenta_ahorro",
    paymentMethod: "Home banking",
    merchant: "Banco Nación",
    status: "completed",
    notes: "",
    createdAt: "2026-10-01T11:00:00.000Z",
    updatedAt: "2026-10-01T11:00:00.000Z",
  },
  {
    id: "tx_034",
    userId: "user_1",
    type: "transfer",
    description: "Pago resumen tarjeta Visa",
    amount: 50000,
    date: "2026-10-25",
    categoryId: null,
    accountId: "acc_cuenta_sueldo",
    transferAccountId: "acc_visa_platinum",
    paymentMethod: "Home banking",
    merchant: "Banco Nación",
    status: "completed",
    notes: "",
    createdAt: "2026-10-25T09:00:00.000Z",
    updatedAt: "2026-10-25T09:00:00.000Z",
  },

  // ---------- Diciembre 2026 y futuras cuotas ----------
  {
    id: "tx_035",
    userId: "user_1",
    type: "expense",
    description: "Notebook Lenovo - Cuota 2/6",
    amount: 100000,
    date: "2026-12-15",
    categoryId: "cat_other_expense",
    accountId: "acc_visa_platinum",
    paymentMethod: "Tarjeta de crédito",
    merchant: "Lenovo Store",
    status: "pending",
    notes: "",
    financedPurchaseId: "fp_notebook",
    installmentNumber: 2,
    installmentTotal: 6,
    createdAt: "2026-11-15T12:00:00.000Z",
    updatedAt: "2026-11-15T12:00:00.000Z",
  },
  {
    id: "tx_036",
    userId: "user_1",
    type: "expense",
    description: "Notebook Lenovo - Cuota 3/6",
    amount: 100000,
    date: "2027-01-15",
    categoryId: "cat_other_expense",
    accountId: "acc_visa_platinum",
    paymentMethod: "Tarjeta de crédito",
    merchant: "Lenovo Store",
    status: "pending",
    notes: "",
    financedPurchaseId: "fp_notebook",
    installmentNumber: 3,
    installmentTotal: 6,
    createdAt: "2026-11-15T12:00:00.000Z",
    updatedAt: "2026-11-15T12:00:00.000Z",
  },
  {
    id: "tx_037",
    userId: "user_1",
    type: "expense",
    description: "Notebook Lenovo - Cuota 4/6",
    amount: 100000,
    date: "2027-02-15",
    categoryId: "cat_other_expense",
    accountId: "acc_visa_platinum",
    paymentMethod: "Tarjeta de crédito",
    merchant: "Lenovo Store",
    status: "pending",
    notes: "",
    financedPurchaseId: "fp_notebook",
    installmentNumber: 4,
    installmentTotal: 6,
    createdAt: "2026-11-15T12:00:00.000Z",
    updatedAt: "2026-11-15T12:00:00.000Z",
  },
  {
    id: "tx_038",
    userId: "user_1",
    type: "expense",
    description: "Notebook Lenovo - Cuota 5/6",
    amount: 100000,
    date: "2027-03-15",
    categoryId: "cat_other_expense",
    accountId: "acc_visa_platinum",
    paymentMethod: "Tarjeta de crédito",
    merchant: "Lenovo Store",
    status: "pending",
    notes: "",
    financedPurchaseId: "fp_notebook",
    installmentNumber: 5,
    installmentTotal: 6,
    createdAt: "2026-11-15T12:00:00.000Z",
    updatedAt: "2026-11-15T12:00:00.000Z",
  },
  {
    id: "tx_039",
    userId: "user_1",
    type: "expense",
    description: "Notebook Lenovo - Cuota 6/6",
    amount: 100000,
    date: "2027-04-15",
    categoryId: "cat_other_expense",
    accountId: "acc_visa_platinum",
    paymentMethod: "Tarjeta de crédito",
    merchant: "Lenovo Store",
    status: "pending",
    notes: "",
    financedPurchaseId: "fp_notebook",
    installmentNumber: 6,
    installmentTotal: 6,
    createdAt: "2026-11-15T12:00:00.000Z",
    updatedAt: "2026-11-15T12:00:00.000Z",
  },

  // Ingreso extra por venta
  {
    id: "tx_040",
    userId: "user_1",
    type: "income",
    description: "Venta de bicicleta usada",
    amount: 180000,
    date: "2026-11-23",
    categoryId: "cat_sales",
    accountId: "acc_mercado_pago",
    paymentMethod: "Transferencia",
    merchant: "Mercado Libre",
    status: "completed",
    notes: "",
    createdAt: "2026-11-23T15:00:00.000Z",
    updatedAt: "2026-11-23T15:00:00.000Z",
  },
];

// ============================================================
// 6. PRESUPUESTOS
// ============================================================
export const budgets = [
  {
    id: "budget_global_nov_2026",
    userId: "user_1",
    categoryId: null,
    name: "Presupuesto global noviembre 2026",
    periodType: "monthly",
    periodStart: "2026-11-01",
    periodEnd: "2026-11-30",
    limitAmount: 700000,
    status: "active",
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-01T00:00:00.000Z",
  },
  {
    id: "budget_food_nov_2026",
    userId: "user_1",
    categoryId: "cat_food",
    name: "Alimentación noviembre 2026",
    periodType: "monthly",
    periodStart: "2026-11-01",
    periodEnd: "2026-11-30",
    limitAmount: 220000,
    status: "active",
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-01T00:00:00.000Z",
  },
  {
    id: "budget_transport_nov_2026",
    userId: "user_1",
    categoryId: "cat_transport",
    name: "Transporte noviembre 2026",
    periodType: "monthly",
    periodStart: "2026-11-01",
    periodEnd: "2026-11-30",
    limitAmount: 120000,
    status: "active",
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-01T00:00:00.000Z",
  },
  {
    id: "budget_food_week_45_2026",
    userId: "user_1",
    categoryId: "cat_food",
    name: "Alimentación semana 45",
    periodType: "weekly",
    periodStart: "2026-11-02",
    periodEnd: "2026-11-08",
    limitAmount: 60000,
    status: "closed",
    createdAt: "2026-11-02T00:00:00.000Z",
    updatedAt: "2026-11-09T00:00:00.000Z",
  },
  {
    id: "budget_entertainment_oct_2026",
    userId: "user_1",
    categoryId: "cat_entertainment",
    name: "Entretenimiento octubre 2026",
    periodType: "monthly",
    periodStart: "2026-10-01",
    periodEnd: "2026-10-31",
    limitAmount: 80000,
    status: "closed",
    createdAt: "2026-10-01T00:00:00.000Z",
    updatedAt: "2026-11-01T00:00:00.000Z",
  },
];

// ============================================================
// 7. OBJETIVOS FINANCIEROS
// currentAmount se almacena como saldo actual. progress se calcula.
// ============================================================
export const financialGoals = [
  {
    id: "goal_1",
    userId: "user_1",
    name: "Fondo de emergencia",
    targetAmount: 2000000,
    currentAmount: 850000,
    targetDate: "2027-06-30",
    status: "in_progress",
    createdAt: "2026-01-15T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "goal_2",
    userId: "user_1",
    name: "Vacaciones",
    targetAmount: 1000000,
    currentAmount: 350000,
    targetDate: "2027-01-15",
    status: "in_progress",
    createdAt: "2026-02-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "goal_3",
    userId: "user_1",
    name: "Auto nuevo",
    targetAmount: 8500000,
    currentAmount: 1200000,
    targetDate: "2028-12-31",
    status: "in_progress",
    createdAt: "2026-03-10T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "goal_4",
    userId: "user_1",
    name: "Cambio de notebook",
    targetAmount: 1800000,
    currentAmount: 640000,
    targetDate: "2027-03-31",
    status: "in_progress",
    createdAt: "2026-04-05T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "goal_5",
    userId: "user_1",
    name: "Curso de especialización",
    targetAmount: 450000,
    currentAmount: 180000,
    targetDate: "2027-02-28",
    status: "in_progress",
    createdAt: "2026-05-20T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "goal_6",
    userId: "user_1",
    name: "Adelanto hipoteca",
    targetAmount: 12000000,
    currentAmount: 2350000,
    targetDate: "2030-01-01",
    status: "in_progress",
    createdAt: "2026-06-01T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "goal_7",
    userId: "user_1",
    name: "Regalo de aniversario",
    targetAmount: 150000,
    currentAmount: 90000,
    targetDate: "2026-12-20",
    status: "in_progress",
    createdAt: "2026-07-15T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
  {
    id: "goal_8",
    userId: "user_1",
    name: "Fondo de inversión",
    targetAmount: 3000000,
    currentAmount: 950000,
    targetDate: "2028-06-30",
    status: "in_progress",
    createdAt: "2026-08-10T00:00:00.000Z",
    updatedAt: "2026-11-30T00:00:00.000Z",
  },
];

// ============================================================
// 8. FUNCIONES DE CÁLCULO (puras)
// ============================================================

/**
 * Filtra movimientos por usuario, período y estado.
 * @param {Array} txList - lista de transacciones
 * @param {Object} opts
 * @param {string} [opts.userId]
 * @param {string} [opts.startDate] - YYYY-MM-DD inclusive
 * @param {string} [opts.endDate] - YYYY-MM-DD inclusive
 * @param {boolean} [opts.includePending=true] - si false, solo completed
 * @param {string[]} [opts.types] - ej. ["income","expense"]
 * @returns {Array}
 */
export function getTransactionsByPeriod(
  txList,
  { userId, startDate, endDate, includePending = true, types = null } = {},
) {
  return txList.filter((t) => {
    if (userId && t.userId !== userId) return false;
    if (startDate && t.date < startDate) return false;
    if (endDate && t.date > endDate) return false;
    if (!includePending && t.status !== "completed") return false;
    if (types && !types.includes(t.type)) return false;
    return true;
  });
}

/** Suma importes de ingresos completados en el período. */
export function getIncomeByPeriod(txList, { userId, startDate, endDate } = {}) {
  return getTransactionsByPeriod(txList, {
    userId,
    startDate,
    endDate,
    includePending: false,
    types: ["income"],
  }).reduce((acc, t) => acc + t.amount, 0);
}

/** Suma importes de egresos completados en el período. */
export function getExpensesByPeriod(
  txList,
  { userId, startDate, endDate, includePending = false } = {},
) {
  return getTransactionsByPeriod(txList, {
    userId,
    startDate,
    endDate,
    includePending,
    types: ["expense"],
  }).reduce((acc, t) => acc + t.amount, 0);
}

/** Balance = ingresos - egresos (solo completados). */
export function getBalanceByPeriod(
  txList,
  { userId, startDate, endDate } = {},
) {
  const income = getIncomeByPeriod(txList, { userId, startDate, endDate });
  const expenses = getExpensesByPeriod(txList, {
    userId,
    startDate,
    endDate,
    includePending: false,
  });
  return income - expenses;
}

/**
 * Agrupa egresos por categoría.
 * @returns {Array<{ categoryId, categoryName, total }>}
 */
export function getExpensesByCategory(
  txList,
  categoriesList,
  { userId, startDate, endDate, includePending = false } = {},
) {
  const filtered = getTransactionsByPeriod(txList, {
    userId,
    startDate,
    endDate,
    includePending,
    types: ["expense"],
  });
  const map = new Map();
  for (const t of filtered) {
    const cat = categoriesList.find((c) => c.id === t.categoryId);
    const key = t.categoryId || "sin_categoria";
    if (!map.has(key)) {
      map.set(key, {
        categoryId: t.categoryId,
        categoryName: cat ? cat.name : "Sin categoría",
        total: 0,
      });
    }
    map.get(key).total += t.amount;
  }
  return Array.from(map.values()).sort((a, b) => b.total - a.total);
}

/**
 * Consumo de un presupuesto.
 * Incluye completed y pending por defecto (gasto planificado del período).
 * @param {Object} budget
 * @param {Array} txList
 * @param {Object} opts
 * @param {boolean} [opts.includePending=true]
 * @returns {{ budgetId, limitAmount, spent, remaining, exceeded, percentage }}
 */
export function getBudgetConsumption(
  budget,
  txList,
  { includePending = true } = {},
) {
  const filtered = getTransactionsByPeriod(txList, {
    userId: budget.userId,
    startDate: budget.periodStart,
    endDate: budget.periodEnd,
    includePending,
    types: ["expense"],
  }).filter((t) =>
    budget.categoryId ? t.categoryId === budget.categoryId : true,
  );

  const spent = filtered.reduce((acc, t) => acc + t.amount, 0);
  const remaining = budget.limitAmount - spent;
  const exceeded = spent > budget.limitAmount;
  const percentage =
    budget.limitAmount > 0 ? (spent / budget.limitAmount) * 100 : 0;
  return {
    budgetId: budget.id,
    limitAmount: budget.limitAmount,
    spent,
    remaining,
    exceeded,
    percentage: Math.round(percentage * 100) / 100,
  };
}

/**
 * Resumen financiero de un período.
 * @returns {{ income, expenses, balance, savings, pendingExpenses }}
 */
export function getFinancialSummary(
  txList,
  { userId, startDate, endDate } = {},
) {
  const income = getIncomeByPeriod(txList, { userId, startDate, endDate });
  const expenses = getExpensesByPeriod(txList, {
    userId,
    startDate,
    endDate,
    includePending: false,
  });
  const pendingExpenses =
    getExpensesByPeriod(txList, {
      userId,
      startDate,
      endDate,
      includePending: true,
    }) - expenses;
  return {
    income,
    expenses,
    balance: income - expenses,
    savings: income - expenses,
    pendingExpenses,
  };
}

/**
 * Evolución mensual (ingresos y egresos completados) para un año.
 * @returns {Array<{ month: "YYYY-MM", income, expenses, savings }>}
 */
export function getMonthlyCashFlow(txList, { userId, year } = {}) {
  const months = new Map();
  const filtered = txList.filter((t) => {
    if (userId && t.userId !== userId) return false;
    if (t.status !== "completed") return false;
    if (t.type !== "income" && t.type !== "expense") return false;
    if (year && !t.date.startsWith(String(year))) return false;
    return true;
  });
  for (const t of filtered) {
    const month = t.date.slice(0, 7);
    if (!months.has(month))
      months.set(month, { month, income: 0, expenses: 0, savings: 0 });
    const m = months.get(month);
    if (t.type === "income") m.income += t.amount;
    else m.expenses += t.amount;
  }
  return Array.from(months.values())
    .map((m) => ({ ...m, savings: m.income - m.expenses }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

/** Movimientos pendientes de un usuario. */
export function getPendingTransactions(txList, { userId } = {}) {
  return txList.filter((t) => t.userId === userId && t.status === "pending");
}

/** Cuotas (transacciones con financedPurchaseId) en un período. */
export function getInstallmentsByPeriod(
  txList,
  { userId, startDate, endDate, includePending = true } = {},
) {
  return getTransactionsByPeriod(txList, {
    userId,
    startDate,
    endDate,
    includePending,
    types: ["expense"],
  }).filter((t) => Boolean(t.financedPurchaseId));
}

/** Progreso de un objetivo (0-100). */
export function getGoalProgress(goal) {
  if (!goal.targetAmount || goal.targetAmount <= 0) return 0;
  return Math.round((goal.currentAmount / goal.targetAmount) * 10000) / 100;
}

// ============================================================
// 9. VALIDACIÓN DE INTEGRIDAD
// ============================================================
export function validateDataApp() {
  const errors = [];

  const userIds = new Set(users.map((u) => u.id));
  const accountIds = new Set(accounts.map((a) => a.id));
  const categoryIds = new Set(categories.map((c) => c.id));
  const financedIds = new Set(financedPurchases.map((f) => f.id));

  // --- Usuarios ---
  const userEmails = new Set();
  for (const u of users) {
    if (!u.id) errors.push("Usuario sin id");
    if (userEmails.has(u.email)) errors.push(`Email duplicado: ${u.email}`);
    userEmails.add(u.email);
  }

  // --- Cuentas ---
  const accountNames = new Set();
  for (const a of accounts) {
    if (!userIds.has(a.userId)) errors.push(`Cuenta ${a.id}: userId inválido`);
    const key = `${a.userId}:${a.name.toLowerCase()}`;
    if (accountNames.has(key)) errors.push(`Cuenta duplicada: ${a.name}`);
    accountNames.add(key);
    if (
      !["bank", "wallet", "cash", "savings", "credit_card"].includes(a.type)
    ) {
      errors.push(`Cuenta ${a.id}: type inválido (${a.type})`);
    }
  }

  // --- Categorías ---
  const categoryNames = new Set();
  for (const c of categories) {
    if (!userIds.has(c.userId))
      errors.push(`Categoría ${c.id}: userId inválido`);
    if (!["income", "expense"].includes(c.type))
      errors.push(`Categoría ${c.id}: type inválido`);
    const key = `${c.type}:${c.name.toLowerCase()}`;
    if (categoryNames.has(key))
      errors.push(`Categoría duplicada: ${c.type} ${c.name}`);
    categoryNames.add(key);
  }

  // --- Movimientos ---
  const txIds = new Set();
  for (const t of transactions) {
    if (txIds.has(t.id)) errors.push(`Transacción duplicada: ${t.id}`);
    txIds.add(t.id);
    if (!userIds.has(t.userId))
      errors.push(`Transacción ${t.id}: userId inválido`);
    if (!accountIds.has(t.accountId))
      errors.push(`Transacción ${t.id}: accountId inválido`);
    if (!(typeof t.amount === "number" && t.amount > 0))
      errors.push(`Transacción ${t.id}: amount debe ser > 0`);
    if (!t.date || !/^\d{4}-\d{2}-\d{2}$/.test(t.date))
      errors.push(`Transacción ${t.id}: date inválida`);
    if (!["income", "expense", "transfer"].includes(t.type))
      errors.push(`Transacción ${t.id}: type inválido`);
    if (!["completed", "pending"].includes(t.status))
      errors.push(`Transacción ${t.id}: status inválido`);

    if (t.type === "income" || t.type === "expense") {
      if (!t.categoryId || !categoryIds.has(t.categoryId)) {
        errors.push(`Transacción ${t.id}: categoryId inválido o ausente`);
      } else {
        const cat = categories.find((c) => c.id === t.categoryId);
        if (cat.type !== t.type) {
          errors.push(
            `Transacción ${t.id}: categoría ${cat.id} es ${cat.type}, pero transacción es ${t.type}`,
          );
        }
      }
    }

    if (t.type === "transfer") {
      if (t.categoryId)
        errors.push(
          `Transacción ${t.id}: transferencia no debe tener categoryId`,
        );
      if (!t.transferAccountId || !accountIds.has(t.transferAccountId)) {
        errors.push(
          `Transacción ${t.id}: transferAccountId inválido o ausente`,
        );
      }
      if (t.accountId === t.transferAccountId) {
        errors.push(
          `Transacción ${t.id}: cuenta origen y destino deben ser distintas`,
        );
      }
    }

    if (t.financedPurchaseId) {
      if (!financedIds.has(t.financedPurchaseId)) {
        errors.push(`Transacción ${t.id}: financedPurchaseId inválido`);
      } else {
        const fp = financedPurchases.find((f) => f.id === t.financedPurchaseId);
        if (
          !Number.isInteger(t.installmentNumber) ||
          t.installmentNumber < 1 ||
          t.installmentNumber > fp.installmentCount
        ) {
          errors.push(`Transacción ${t.id}: installmentNumber inválido`);
        }
        if (t.installmentTotal !== fp.installmentCount) {
          errors.push(
            `Transacción ${t.id}: installmentTotal debe ser ${fp.installmentCount}`,
          );
        }
      }
    }
  }

  // --- Compras financiadas ---
  for (const fp of financedPurchases) {
    if (!userIds.has(fp.userId))
      errors.push(`Compra financiada ${fp.id}: userId inválido`);
    if (!categoryIds.has(fp.categoryId))
      errors.push(`Compra financiada ${fp.id}: categoryId inválido`);
    if (!accountIds.has(fp.accountId))
      errors.push(`Compra financiada ${fp.id}: accountId inválido`);
    const cuotas = transactions.filter((t) => t.financedPurchaseId === fp.id);
    if (cuotas.length !== fp.installmentCount) {
      errors.push(
        `Compra financiada ${fp.id}: se esperaban ${fp.installmentCount} cuotas, hay ${cuotas.length}`,
      );
    }
    const suma = cuotas.reduce((acc, t) => acc + t.amount, 0);
    if (Math.abs(suma - fp.totalAmount) > 0.01) {
      errors.push(
        `Compra financiada ${fp.id}: suma de cuotas ${suma} != total ${fp.totalAmount}`,
      );
    }
    const numeros = new Set(cuotas.map((t) => t.installmentNumber));
    if (numeros.size !== fp.installmentCount) {
      errors.push(
        `Compra financiada ${fp.id}: números de cuota duplicados o faltantes`,
      );
    }
  }

  // --- Presupuestos ---
  for (const b of budgets) {
    if (!userIds.has(b.userId))
      errors.push(`Presupuesto ${b.id}: userId inválido`);
    if (b.categoryId && !categoryIds.has(b.categoryId))
      errors.push(`Presupuesto ${b.id}: categoryId inválido`);
    if (!["monthly", "weekly"].includes(b.periodType))
      errors.push(`Presupuesto ${b.id}: periodType inválido`);
    if (!b.periodStart || !b.periodEnd || b.periodStart >= b.periodEnd) {
      errors.push(`Presupuesto ${b.id}: período inválido`);
    }
    if (!(typeof b.limitAmount === "number" && b.limitAmount > 0)) {
      errors.push(`Presupuesto ${b.id}: limitAmount debe ser > 0`);
    }
    if (b.categoryId) {
      const cat = categories.find((c) => c.id === b.categoryId);
      if (cat.type !== "expense")
        errors.push(`Presupuesto ${b.id}: la categoría debe ser de egreso`);
    }
    // Solapamiento de presupuestos (mismo usuario, misma categoría, mismo periodType)
    for (const other of budgets) {
      if (other.id === b.id) continue;
      if (other.userId !== b.userId) continue;
      if (other.categoryId !== b.categoryId) continue;
      if (other.periodType !== b.periodType) continue;
      const overlap =
        b.periodStart <= other.periodEnd && other.periodStart <= b.periodEnd;
      if (overlap)
        errors.push(`Presupuestos ${b.id} y ${other.id}: períodos solapados`);
    }
  }

  // --- Objetivos ---
  for (const g of financialGoals) {
    if (!userIds.has(g.userId))
      errors.push(`Objetivo ${g.id}: userId inválido`);
    if (!(typeof g.targetAmount === "number" && g.targetAmount > 0))
      errors.push(`Objetivo ${g.id}: targetAmount inválido`);
    if (!(typeof g.currentAmount === "number" && g.currentAmount >= 0))
      errors.push(`Objetivo ${g.id}: currentAmount inválido`);
    if (g.targetDate && !/^\d{4}-\d{2}-\d{2}$/.test(g.targetDate))
      errors.push(`Objetivo ${g.id}: targetDate inválida`);
  }

  return errors;
}
