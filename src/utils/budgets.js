// ===== AJUSTÁ ESTO A TU data.js (es lo único que depende de tu modelo) =====
export const isIncome = (tx) => tx.type === "income";
export const isExpense = (tx) => tx.type === "expense";
export const txCategory = (tx) => tx.category; // id o nombre que guarda la transacción
export const categoryKey = (c) => c.id; // debe coincidir con txCategory
export const isExpenseCategory = (c) => c.type === "expense";
// ==========================================================================

const pad = (n) => String(n).padStart(2, "0");
const toISO = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => {
  const [y, m, d] = s.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const formatARS = (n) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(n || 0);

export const newId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

// ---------- Períodos: mensual "2026-12" · semanal = lunes "2026-12-07" ----------
export function getPeriodKey(period, date = new Date()) {
  if (period === "monthly")
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return toISO(d);
}

export function getRange(period, key) {
  if (period === "monthly") {
    const [y, m] = key.split("-").map(Number);
    return { start: `${key}-01`, end: toISO(new Date(y, m, 0)) };
  }
  const start = parse(key);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return { start: key, end: toISO(end) };
}

export function shiftKey(period, key, delta) {
  if (period === "monthly") {
    const [y, m] = key.split("-").map(Number);
    return getPeriodKey("monthly", new Date(y, m - 1 + delta, 1));
  }
  const d = parse(key);
  d.setDate(d.getDate() + 7 * delta);
  return toISO(d);
}

export function periodLabel(period, key) {
  if (period === "monthly") {
    const [y, m] = key.split("-").map(Number);
    const s = new Date(y, m - 1, 1).toLocaleDateString("es-AR", {
      month: "long",
      year: "numeric",
    });
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  const { start, end } = getRange("weekly", key);
  const f = (s) =>
    parse(s).toLocaleDateString("es-AR", { day: "numeric", month: "short" });
  return `Semana del ${f(start)} al ${f(end)}`;
}

// ---------- Ingresos y gastos del período ----------
// Una compra en cuotas pesa en cada mes en que se paga una cuota.
function expandExpense(tx) {
  const total = Math.abs(Number(tx.amount));
  const date = String(tx.date).slice(0, 10);
  const n =
    Number(tx.installments) > 1 && !tx.installmentNumber
      ? Number(tx.installments)
      : 1;
  if (n === 1) return [{ date, amount: total }];
  const base = parse(date);
  return Array.from({ length: n }, (_, i) => {
    const lastDay = new Date(
      base.getFullYear(),
      base.getMonth() + i + 1,
      0,
    ).getDate();
    const d = new Date(
      base.getFullYear(),
      base.getMonth() + i,
      Math.min(base.getDate(), lastDay),
    );
    return { date: toISO(d), amount: total / n };
  });
}

export function summarize(transactions, range) {
  let income = 0;
  let spent = 0;
  const byCategory = {};
  const inRange = (d) => d >= range.start && d <= range.end;

  transactions.forEach((tx) => {
    if (isIncome(tx)) {
      if (inRange(String(tx.date).slice(0, 10)))
        income += Math.abs(Number(tx.amount));
    } else if (isExpense(tx)) {
      expandExpense(tx).forEach(({ date, amount }) => {
        if (!inRange(date)) return;
        spent += amount;
        byCategory[txCategory(tx)] = (byCategory[txCategory(tx)] || 0) + amount;
      });
    }
  });
  return { income, spent, byCategory };
}

// verde hasta 75% · amarillo de 75% a 100% · rojo si se pasó
export function getStatus(spent, amount) {
  const pct = amount > 0 ? (spent / amount) * 100 : 0;
  return { pct, status: pct > 100 ? "over" : pct >= 75 ? "warning" : "ok" };
}

// ---------- Plantilla simple ----------
// Global = 80% de los ingresos del período anterior + un tope por categoría igual a lo gastado ese período.
export function buildTemplate({
  transactions,
  period,
  key,
  expenseCategories,
}) {
  const prev = summarize(
    transactions,
    getRange(period, shiftKey(period, key, -1)),
  );
  const now = summarize(transactions, getRange(period, key));
  const step = period === "monthly" ? 1000 : 500;
  const up = (n) => Math.ceil(n / step) * step;
  const income = prev.income || now.income;

  const items = [];
  if (income > 0)
    items.push({ scope: "global", categoryId: null, amount: up(income * 0.8) });
  expenseCategories.forEach((c) => {
    const s = prev.byCategory[categoryKey(c)];
    if (s > 0)
      items.push({
        scope: "category",
        categoryId: categoryKey(c),
        amount: up(s),
      });
  });
  return items.map((i) => ({ ...i, id: newId(), period, periodKey: key }));
}
