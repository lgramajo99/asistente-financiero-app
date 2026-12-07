import {
  budgets,
  categories as rawCategories,
  getTransactionsByPeriod,
  transactions,
} from "../data/dataApp";

// Período "actual" de la demo (noviembre 2026).
// Reemplazar por el mes real cuando exista backend.
export const CURRENT_PERIOD = Object.freeze({
  userId: "user_1",
  startDate: "2026-11-01",
  endDate: "2026-11-30",
});

/**
 * Map { [categoryId]: amount } con la suma de movimientos completados
 * (income + expense) del período. Incluye 0 para categorías sin movimientos.
 */
export function getAmountsByCategory(period = CURRENT_PERIOD) {
  const filtered = getTransactionsByPeriod(transactions, {
    userId: period.userId,
    startDate: period.startDate,
    endDate: period.endDate,
    includePending: false,
    types: ["income", "expense"], // las transferencias no tienen categoría
  });

  const amounts = Object.fromEntries(rawCategories.map((c) => [c.id, 0]));
  for (const tx of filtered) {
    if (tx.categoryId in amounts) amounts[tx.categoryId] += tx.amount;
  }
  return amounts;
}

/**
 * Presupuesto mensual vigente para una categoría (0 si no tiene).
 * Solo aplica a egresos: los ingresos no llevan budget en dataApp.
 */
export function getCategoryBudgetFor(categoryId, period = CURRENT_PERIOD) {
  const match = budgets.find(
    (b) =>
      b.userId === period.userId &&
      b.categoryId === categoryId &&
      b.status === "active" &&
      b.periodStart <= period.startDate &&
      b.periodEnd >= period.endDate,
  );
  return match?.limitAmount ?? 0;
}

/** Map { [categoryId]: target } inicial para todas las categorías. */
export function getTargetsByCategory(period = CURRENT_PERIOD) {
  return Object.fromEntries(
    rawCategories.map((c) => [c.id, getCategoryBudgetFor(c.id, period)]),
  );
}
