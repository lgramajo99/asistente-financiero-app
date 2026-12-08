import { Pencil, Trash2 } from "lucide-react";
import { formatARS, getStatus } from "../../utils/budgets";

const STYLES = {
  ok: {
    bar: "bg-emerald-500",
    chip: "bg-emerald-50 text-emerald-700",
    label: "Vas bien",
  },
  warning: {
    bar: "bg-amber-500",
    chip: "bg-amber-50 text-amber-700",
    label: "Cerca del tope",
  },
  over: {
    bar: "bg-red-500",
    chip: "bg-red-50 text-red-700",
    label: "Te pasaste",
  },
};

export default function BudgetCard({ budget, name, spent, onEdit, onDelete }) {
  const { pct, status } = getStatus(spent, budget.amount);
  const s = STYLES[status];
  const remaining = budget.amount - spent;

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-medium text-gray-900">{name}</h3>
          <p className="text-sm text-gray-500">
            Tope {formatARS(budget.amount)}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${s.chip}`}
        >
          {s.label}
        </span>
      </div>

      <div
        className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100"
        role="progressbar"
        aria-label={`Gastado en ${name}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(Math.min(pct, 100))}
      >
        <div
          className={`h-full rounded-full ${s.bar}`}
          style={{ width: `${Math.min(100, pct)}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="tabular-nums text-gray-600">
          Gastaste {formatARS(spent)}
        </span>
        <span
          className={`tabular-nums ${remaining < 0 ? "text-red-600" : "text-gray-600"}`}
        >
          {remaining >= 0
            ? `Te quedan ${formatARS(remaining)}`
            : `Te pasaste ${formatARS(-remaining)}`}
        </span>
      </div>

      <div className="mt-3 flex justify-end gap-1 border-t border-gray-100 pt-3">
        <button
          type="button"
          aria-label={`Editar ${name}`}
          onClick={() => onEdit(budget)}
          className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
        >
          <Pencil size={16} />
        </button>
        <button
          type="button"
          aria-label={`Eliminar ${name}`}
          onClick={() => onDelete(budget)}
          className="rounded-md p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}
