import { useState } from "react";
import { categoryKey } from "../../utils/budgets";

// Se monta solo cuando está abierto, así el estado se reinicia en cada apertura.
export default function BudgetForm({
  editing,
  presetScope,
  categories,
  takenIds,
  hasGlobal,
  onSave,
  onClose,
}) {
  const [scope, setScope] = useState(
    editing?.scope ?? presetScope ?? "category",
  );
  const [categoryId, setCategoryId] = useState(
    editing?.categoryId != null ? String(editing.categoryId) : "",
  );
  const [amount, setAmount] = useState(editing ? String(editing.amount) : "");
  const [error, setError] = useState("");

  const available = categories.filter(
    (c) => !takenIds.includes(String(categoryKey(c))),
  );

  const submit = (e) => {
    e.preventDefault();
    const value = Number(amount);
    if (!(value > 0)) return setError("Ingresá un monto mayor a cero.");
    if (scope === "global")
      return onSave({ scope, categoryId: null, amount: value });
    const cat = categories.find((c) => String(categoryKey(c)) === categoryId);
    if (!cat) return setError("Elegí una categoría.");
    onSave({ scope, categoryId: categoryKey(cat), amount: value });
  };

  const field =
    "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="budget-title"
        onSubmit={submit}
        className="w-full max-w-sm rounded-2xl bg-white p-6"
      >
        <h2 id="budget-title" className="text-lg font-semibold text-gray-900">
          {editing ? "Editar presupuesto" : "Nuevo presupuesto"}
        </h2>

        {!editing && (
          <>
            <label
              htmlFor="b-scope"
              className="mt-4 block text-sm font-medium text-gray-700"
            >
              Tipo
            </label>
            <select
              id="b-scope"
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className={field}
            >
              <option value="category">Por categoría</option>
              <option value="global" disabled={hasGlobal}>
                Global{hasGlobal ? " (ya existe)" : ""}
              </option>
            </select>

            {scope === "category" && (
              <>
                <label
                  htmlFor="b-cat"
                  className="mt-4 block text-sm font-medium text-gray-700"
                >
                  Categoría
                </label>
                <select
                  id="b-cat"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className={field}
                >
                  <option value="">Elegí una categoría</option>
                  {available.map((c) => (
                    <option
                      key={String(categoryKey(c))}
                      value={String(categoryKey(c))}
                    >
                      {c.name}
                    </option>
                  ))}
                </select>
              </>
            )}
          </>
        )}

        <label
          htmlFor="b-amount"
          className="mt-4 block text-sm font-medium text-gray-700"
        >
          Monto del tope (ARS)
        </label>
        <input
          id="b-amount"
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          autoFocus
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Ej: 200000"
          className={`${field} tabular-nums`}
        />

        {error && (
          <p role="alert" className="mt-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}
