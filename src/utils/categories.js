const arsFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

// Si ya tenés un formateador de moneda en el proyecto, usá ese.
export const formatARS = (value) => arsFormatter.format(value);

// Tailwind necesita ver las clases completas, por eso van escritas una por una.
export const categoryColors = {
  emerald: { soft: "bg-emerald-50 text-emerald-600", bar: "bg-emerald-500" },
  orange: { soft: "bg-orange-50 text-orange-600", bar: "bg-orange-500" },
  sky: { soft: "bg-sky-50 text-sky-600", bar: "bg-sky-500" },
  indigo: { soft: "bg-indigo-50 text-indigo-600", bar: "bg-indigo-500" },
  teal: { soft: "bg-teal-50 text-teal-600", bar: "bg-teal-500" },
  violet: { soft: "bg-violet-50 text-violet-600", bar: "bg-violet-500" },
  cyan: { soft: "bg-cyan-50 text-cyan-600", bar: "bg-cyan-500" },
  pink: { soft: "bg-pink-50 text-pink-600", bar: "bg-pink-500" },
  lime: { soft: "bg-lime-50 text-lime-700", bar: "bg-lime-500" },
  amber: { soft: "bg-amber-50 text-amber-600", bar: "bg-amber-500" },
  slate: { soft: "bg-slate-100 text-slate-600", bar: "bg-slate-500" },
};

// Máximo de categorías activas por tipo.
export const MAX_ACTIVE = { expense: 10, income: 6 };

export const typeLabels = {
  expense: { amount: "Gastado", target: "Presupuesto", of: "del presupuesto" },
  income: { amount: "Recibido", target: "Meta", of: "de la meta" },
};

// Porcentaje de avance. En gastos la barra avisa cuando te acercás al límite.
export function getProgress({ amount, target, type, color }) {
  const raw = target > 0 ? (amount / target) * 100 : 0;
  let barClass = categoryColors[color]?.bar ?? categoryColors.slate.bar;

  if (type === "expense") {
    if (raw >= 100) barClass = "bg-rose-500";
    else if (raw >= 80) barClass = "bg-amber-500";
  }

  return {
    percent: Math.min(100, Math.round(raw)),
    rawPercent: Math.round(raw),
    barClass,
  };
}

// Búsqueda sin distinguir mayúsculas ni tildes.
export const normalizeText = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
