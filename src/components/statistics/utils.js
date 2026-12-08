import {
  getTransactionsByPeriod,
  getFinancialSummary,
} from "../../data/dataApp";

export const PERIODOS = [
  { id: "semana", label: "Semana" },
  { id: "mes", label: "Mes" },
  { id: "trimestre", label: "3 meses" },
  { id: "anio", label: "Año" },
];

const pad = (n) => String(n).padStart(2, "0");
const aISO = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const deISO = (str) => {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const formatearPesos = (n) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(n);

export const formatearCompacto = (n) =>
  new Intl.NumberFormat("es-AR", { notation: "compact" }).format(n);

// Los datos de ejemplo llegan hasta noviembre de 2026 (y hay cuotas
// pendientes a futuro), así que tomamos como "hoy" la fecha del último
// movimiento completado. Con datos reales, devolvé new Date().
export function fechaDeReferencia(transacciones) {
  const fechas = transacciones
    .filter((t) => t.status === "completed" && t.type !== "transfer")
    .map((t) => t.date)
    .sort();
  return fechas.length ? deISO(fechas[fechas.length - 1]) : new Date();
}

export function rangoDelPeriodo(periodo, hoy) {
  const y = hoy.getFullYear();
  const m = hoy.getMonth();
  const d = hoy.getDate();

  const inicios = {
    semana: new Date(y, m, d - 6), // últimos 7 días
    mes: new Date(y, m, 1), // mes calendario
    trimestre: new Date(y, m - 2, 1), // este mes y los 2 anteriores
    anio: new Date(y, 0, 1), // desde enero
  };
  return { startDate: aISO(inicios[periodo]), endDate: aISO(hoy) };
}

// Solo movimientos completados; las transferencias no cuentan.
export function calcularTotales(transacciones, rango) {
  const { income, expenses, balance } = getFinancialSummary(
    transacciones,
    rango,
  );
  return { ingresos: income, gastos: expenses, balance };
}

const etiqueta = (fecha, periodo) => {
  if (periodo === "semana")
    return fecha.toLocaleDateString("es-AR", {
      weekday: "short",
      day: "numeric",
    });
  if (periodo === "mes") return String(fecha.getDate());
  return fecha.toLocaleDateString("es-AR", { month: "short" });
};

// Semana y mes se agrupan por día; 3 meses y año, por mes.
export function armarSerie(transacciones, periodo, { startDate, endDate }) {
  const porDia = periodo === "semana" || periodo === "mes";
  const clave = (iso) => (porDia ? iso : iso.slice(0, 7));

  const grupos = new Map();
  const cursor = deISO(startDate);
  const fin = deISO(endDate);
  while (cursor <= fin) {
    grupos.set(clave(aISO(cursor)), {
      nombre: etiqueta(cursor, periodo),
      ingresos: 0,
      gastos: 0,
    });
    if (porDia) cursor.setDate(cursor.getDate() + 1);
    else cursor.setMonth(cursor.getMonth() + 1);
  }

  getTransactionsByPeriod(transacciones, {
    startDate,
    endDate,
    includePending: false,
    types: ["income", "expense"],
  }).forEach((t) => {
    const grupo = grupos.get(clave(t.date));
    if (!grupo) return;
    if (t.type === "income") grupo.ingresos += t.amount;
    else grupo.gastos += t.amount;
  });

  return [...grupos.values()];
}
