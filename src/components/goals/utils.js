import { getGoalProgress } from "../../data/dataApp";

const MS_DIA = 24 * 60 * 60 * 1000;

const deISO = (str) => {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const inicioDelDia = (d) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const formatearPesos = (n) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(n);

export const formatearFecha = (iso) =>
  deISO(iso).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// Porcentaje entero para mostrar; la barra nunca pasa de 100.
export const porcentaje = (goal) =>
  Math.min(100, Math.round(getGoalProgress(goal)));

export const diasRestantes = (iso, hoy = new Date()) =>
  Math.round((deISO(iso) - inicioDelDia(hoy)) / MS_DIA);

export function tiempoRestante(iso, hoy = new Date()) {
  const dias = diasRestantes(iso, hoy);
  if (dias < 0) return { texto: "Plazo vencido", vencido: true };
  if (dias === 0) return { texto: "Vence hoy", vencido: false };
  if (dias === 1) return { texto: "Falta 1 día", vencido: false };
  if (dias <= 45) return { texto: `Faltan ${dias} días`, vencido: false };

  const meses = Math.round(dias / 30.44);
  if (meses < 24) return { texto: `Faltan ${meses} meses`, vencido: false };

  const anios = Math.floor(meses / 12);
  const resto = meses % 12;
  const textoAnios = `${anios} años`;
  const textoResto = resto
    ? ` y ${resto} ${resto === 1 ? "mes" : "meses"}`
    : "";
  return { texto: `Faltan ${textoAnios}${textoResto}`, vencido: false };
}

// Cuánto ahorrar por mes para llegar a la meta en la fecha límite.
export function ahorroMensual(goal, hoy = new Date()) {
  const faltante = goal.targetAmount - goal.currentAmount;
  if (faltante <= 0) return null;
  const dias = diasRestantes(goal.targetDate, hoy);
  if (dias <= 0) return null;
  const meses = Math.max(1, Math.ceil(dias / 30.44));
  return { monto: Math.ceil(faltante / meses), meses };
}

// Si el objetivo en curso llegó a la meta, pasa a completado.
export const normalizarEstado = (goal) =>
  goal.status === "in_progress" && goal.currentAmount >= goal.targetAmount
    ? { ...goal, status: "completed" }
    : goal;

// En curso primero (por fecha límite), completados al final.
export const ordenarObjetivos = (goals) =>
  [...goals].sort((a, b) => {
    const aListo = a.status === "completed";
    const bListo = b.status === "completed";
    if (aListo !== bListo) return aListo ? 1 : -1;
    return a.targetDate.localeCompare(b.targetDate);
  });
