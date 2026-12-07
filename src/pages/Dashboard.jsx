import { useMemo, useState } from "react";
import WelcomeHeader from "../components/transactions/WelcomeHeader";
import SummaryCard from "../components/dashbord/SummaryCard";
import RecentTransactions from "../components/transactions/RecentTransactions";
import {
  users,
  categories,
  transactions,
  getFinancialSummary,
  getMonthlyCashFlow,
  getTransactionsByPeriod,
} from "../data/dataApp";

// ------------------------------------------------------------
// Usuario actual (mientras no haya autenticación: el primero)
// ------------------------------------------------------------
const currentUser = users[0];

// ------------------------------------------------------------
// Helpers de fechas (strings YYYY-MM-DD / YYYY-MM, sin zonas horarias)
// ------------------------------------------------------------
const pad = (n) => String(n).padStart(2, "0");

function addMonths(ym, delta) {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`;
}

function monthStart(ym) {
  return `${ym}-01`;
}

function monthEnd(ym) {
  const [y, m] = ym.split("-").map(Number);
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return `${ym}-${pad(last)}`;
}

/**
 * Mes de referencia = último mes con movimientos completados.
 * Los datos de dataApp.js llegan hasta noviembre 2026; si se usara el mes
 * calendario actual el Dashboard quedaría vacío.
 * Para usar el mes real: const REFERENCE_MONTH = new Date().toISOString().slice(0, 7);
 */
const cashFlow = getMonthlyCashFlow(transactions, { userId: currentUser.id });
const REFERENCE_MONTH =
  cashFlow.length > 0
    ? cashFlow[cashFlow.length - 1].month
    : new Date().toISOString().slice(0, 7);

/**
 * Devuelve el rango del período seleccionado y el del período anterior
 * (de igual duración) para calcular las comparaciones.
 */
function getPeriodRanges(period) {
  const ref = REFERENCE_MONTH;

  switch (period) {
    case "Mes anterior": {
      const cur = addMonths(ref, -1);
      const prev = addMonths(ref, -2);
      return {
        current: { startDate: monthStart(cur), endDate: monthEnd(cur) },
        previous: { startDate: monthStart(prev), endDate: monthEnd(prev) },
        label: "vs mes anterior",
      };
    }
    case "Últimos 3 meses": {
      const from = addMonths(ref, -2);
      const prevFrom = addMonths(ref, -5);
      const prevTo = addMonths(ref, -3);
      return {
        current: { startDate: monthStart(from), endDate: monthEnd(ref) },
        previous: {
          startDate: monthStart(prevFrom),
          endDate: monthEnd(prevTo),
        },
        label: "vs 3 meses anteriores",
      };
    }
    case "Este año": {
      const year = Number(ref.slice(0, 4));
      return {
        current: { startDate: `${year}-01-01`, endDate: `${year}-12-31` },
        previous: {
          startDate: `${year - 1}-01-01`,
          endDate: `${year - 1}-12-31`,
        },
        label: "vs año anterior",
      };
    }
    case "Este mes":
    default: {
      const prev = addMonths(ref, -1);
      return {
        current: { startDate: monthStart(ref), endDate: monthEnd(ref) },
        previous: { startDate: monthStart(prev), endDate: monthEnd(prev) },
        label: "vs mes anterior",
      };
    }
  }
}

/**
 * Variación porcentual entre dos valores (1 decimal).
 * Devuelve undefined si no hay base de comparación, así SummaryCard
 * oculta el badge en lugar de mostrar "0%".
 */
function percentChange(current, previous) {
  if (!previous || previous <= 0) return undefined;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

export default function Dashboard() {
  const [period, setPeriod] = useState("Este mes");

  const { summary, comparisons, savingsDescription, recentTransactions } =
    useMemo(() => {
      const { current, previous, label } = getPeriodRanges(period);
      const userId = currentUser.id;

      const summary = getFinancialSummary(transactions, { userId, ...current });
      const prevSummary = getFinancialSummary(transactions, {
        userId,
        ...previous,
      });

      const comparisons = {
        income: {
          percentage: percentChange(summary.income, prevSummary.income),
          description: label,
        },
        expenses: {
          percentage: percentChange(summary.expenses, prevSummary.expenses),
          description: label,
        },
      };

      const savingsDescription =
        summary.income > 0
          ? `${Math.round((summary.savings / summary.income) * 100)}% de tus ingresos`
          : "Sin ingresos en el período";

      // Últimos movimientos completados (ingresos y egresos) del período
      const recentTransactions = getTransactionsByPeriod(transactions, {
        userId,
        ...current,
        includePending: false,
        types: ["income", "expense"],
      })
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((t) => {
          const category = categories.find((c) => c.id === t.categoryId);
          return {
            ...t,
            category: category ? category.name : "Sin categoría",
            categoryColor: category?.color,
            categoryIcon: category?.icon,
          };
        });

      return { summary, comparisons, savingsDescription, recentTransactions };
    }, [period]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-6 sm:p-8">
      {/* Encabezado */}
      <WelcomeHeader
        userName={currentUser.name}
        period={period}
        onPeriodChange={setPeriod}
      />

      {/* Resumen financiero */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Resumen financiero
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Una visión general de tu dinero.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Balance disponible"
            amount={summary.balance}
            type="balance"
            description="Dinero disponible"
          />

          <SummaryCard
            title="Ingresos"
            amount={summary.income}
            type="income"
            percentage={comparisons.income.percentage}
            description={comparisons.income.description}
          />

          <SummaryCard
            title="Gastos"
            amount={summary.expenses}
            type="expense"
            percentage={comparisons.expenses.percentage}
            description={comparisons.expenses.description}
          />

          <SummaryCard
            title="Ahorros"
            amount={summary.savings}
            type="savings"
            description={savingsDescription}
          />
        </div>
      </section>

      <RecentTransactions transactions={recentTransactions} limit={5} />
    </div>
  );
}
