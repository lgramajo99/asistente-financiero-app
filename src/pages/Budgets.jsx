import { useMemo, useState } from "react";
import { AlertTriangle, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { transactions, categories } from "../data/dataApp";
import {
  buildTemplate,
  categoryKey,
  formatARS,
  getPeriodKey,
  getRange,
  isExpenseCategory,
  newId,
  periodLabel,
  shiftKey,
  summarize,
} from "../utils/budgets";
import BudgetCard from "../components/budgets/BudgetCard";
import BudgetForm from "../components/budgets/BudgetForm";

export default function Budgets() {
  const [period, setPeriod] = useState("monthly");
  const [key, setKey] = useState(() => getPeriodKey("monthly"));
  const [budgets, setBudgets] = useState([]); // arranca vacío: el usuario lo arma solo
  const [form, setForm] = useState(null); // null = cerrado · { editing?, scope? } = abierto

  const expenseCategories = useMemo(
    () => categories.filter(isExpenseCategory),
    [],
  );
  const nameOf = (id) =>
    expenseCategories.find((c) => String(categoryKey(c)) === String(id))
      ?.name ?? "Categoría";

  const summary = useMemo(
    () => summarize(transactions, getRange(period, key)),
    [period, key],
  );
  const current = budgets.filter(
    (b) => b.period === period && b.periodKey === key,
  );
  const globalBudget = current.find((b) => b.scope === "global");
  const assigned = current
    .filter((b) => b.scope === "category")
    .reduce((sum, b) => sum + b.amount, 0);
  const spentFor = (b) =>
    b.scope === "global"
      ? summary.spent
      : summary.byCategory[b.categoryId] || 0;
  const over = current.filter((b) => spentFor(b) > b.amount);

  const prevKey = shiftKey(period, key, -1);
  const copyable = budgets.filter(
    (p) =>
      p.period === period &&
      p.periodKey === prevKey &&
      !current.some(
        (b) => b.scope === p.scope && b.categoryId === p.categoryId,
      ),
  );

  const changePeriod = (p) => {
    setPeriod(p);
    setKey(getPeriodKey(p));
  };

  const save = ({ scope, categoryId, amount }) => {
    setBudgets((prev) =>
      form.editing
        ? prev.map((b) => (b.id === form.editing.id ? { ...b, amount } : b))
        : [
            ...prev,
            { id: newId(), scope, categoryId, amount, period, periodKey: key },
          ],
    );
    setForm(null);
  };

  const remove = (b) => {
    const name =
      b.scope === "global" ? "el presupuesto global" : nameOf(b.categoryId);
    if (window.confirm(`¿Eliminar ${name}?`))
      setBudgets((prev) => prev.filter((x) => x.id !== b.id));
  };

  const repeatPrevious = () =>
    setBudgets((prev) => [
      ...prev,
      ...copyable.map((b) => ({ ...b, id: newId(), periodKey: key })),
    ]);

  const useTemplate = () => {
    const items = buildTemplate({
      transactions,
      period,
      key,
      expenseCategories,
    });
    if (items.length === 0)
      return window.alert(
        "No hay datos del período anterior para armar una plantilla. Creá tu presupuesto desde cero.",
      );
    setBudgets((prev) => [...prev, ...items]);
  };

  const btn = "rounded-lg px-4 py-2 text-sm font-medium";
  const unassigned = summary.income - assigned;

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Presupuestos</h1>
          <p className="text-sm text-gray-500">
            Definí cuánto querés gastar y seguí cómo vas.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setForm({})}
          className={`${btn} inline-flex items-center gap-2 bg-indigo-600 text-white hover:bg-indigo-700`}
        >
          <Plus size={16} /> Nuevo presupuesto
        </button>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Tipo de período"
          className="inline-flex rounded-lg bg-gray-100 p-1"
        >
          {[
            ["monthly", "Mensual"],
            ["weekly", "Semanal"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={period === value}
              onClick={() => changePeriod(value)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${period === value ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Período anterior"
            onClick={() => setKey(shiftKey(period, key, -1))}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="min-w-[10rem] text-center text-sm font-medium text-gray-900">
            {periodLabel(period, key)}
          </span>
          <button
            type="button"
            aria-label="Período siguiente"
            onClick={() => setKey(shiftKey(period, key, 1))}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {over.length > 0 && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertTriangle
            size={18}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p>
            Te pasaste del tope en:{" "}
            {over
              .map((b) =>
                b.scope === "global"
                  ? "Presupuesto global"
                  : nameOf(b.categoryId),
              )
              .join(", ")}
            .
          </p>
        </div>
      )}

      {current.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <h2 className="text-lg font-semibold text-gray-900">
            Todavía no armaste tu presupuesto
          </h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-gray-500">
            Armalo desde cero o empezá con una plantilla simple: un tope global
            del 80% de tus ingresos del período anterior y un tope por categoría
            igual a lo que gastaste en ese período.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setForm({})}
              className={`${btn} bg-indigo-600 text-white hover:bg-indigo-700`}
            >
              Crear desde cero
            </button>
            <button
              type="button"
              onClick={useTemplate}
              className={`${btn} border border-gray-300 text-gray-700 hover:bg-gray-50`}
            >
              Usar plantilla simple
            </button>
            {copyable.length > 0 && (
              <button
                type="button"
                onClick={repeatPrevious}
                className={`${btn} border border-gray-300 text-gray-700 hover:bg-gray-50`}
              >
                Repetir el período anterior
              </button>
            )}
          </div>
        </section>
      ) : (
        <>
          <dl className="grid grid-cols-3 gap-4 rounded-xl border border-gray-200 bg-white p-5">
            <div>
              <dt className="text-sm text-gray-500">Ingresos</dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums text-gray-900">
                {formatARS(summary.income)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Gastado</dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums text-gray-900">
                {formatARS(summary.spent)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Sin asignar</dt>
              <dd
                className={`mt-1 text-lg font-semibold tabular-nums ${unassigned < 0 ? "text-red-600" : "text-gray-900"}`}
              >
                {formatARS(unassigned)}
              </dd>
            </div>
          </dl>

          <section
            aria-label="Topes de gasto"
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {current.map((b) => (
              <BudgetCard
                key={b.id}
                budget={b}
                name={
                  b.scope === "global"
                    ? "Presupuesto global"
                    : nameOf(b.categoryId)
                }
                spent={spentFor(b)}
                onEdit={(x) => setForm({ editing: x })}
                onDelete={remove}
              />
            ))}
          </section>

          {copyable.length > 0 && (
            <button
              type="button"
              onClick={repeatPrevious}
              className="text-sm font-medium text-indigo-600 hover:underline"
            >
              Agregar {copyable.length}{" "}
              {copyable.length === 1 ? "tope" : "topes"} del período anterior
            </button>
          )}
        </>
      )}

      {form && (
        <BudgetForm
          editing={form.editing}
          presetScope={form.scope}
          categories={expenseCategories}
          takenIds={current
            .filter((b) => b.scope === "category")
            .map((b) => String(b.categoryId))}
          hasGlobal={!!globalBudget}
          onSave={save}
          onClose={() => setForm(null)}
        />
      )}
    </div>
  );
}
