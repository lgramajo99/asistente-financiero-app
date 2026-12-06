import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { CategoryIcon } from "./CategoryItems";
import { typeLabels } from "../../utils/categories";

export default function CategoryEditModal({
  category,
  canActivate,
  maxActive,
  onClose,
  onSave,
}) {
  const [target, setTarget] = useState(String(category.target));
  const [active, setActive] = useState(category.active);

  const labels = typeLabels[category.type];
  const targetNumber = Number(target);
  const isValid =
    target !== "" && Number.isFinite(targetNumber) && targetNumber >= 0;
  const switchDisabled = !category.active && !canActivate;

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid) return;
    onSave(category.id, { target: targetNumber, active });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-category-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <CategoryIcon icon={category.icon} color={category.color} />
            <h2
              id="edit-category-title"
              className="text-lg font-semibold text-slate-900"
            >
              Editar {category.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div>
            <label
              htmlFor="category-target"
              className="block text-sm font-medium text-slate-700"
            >
              {labels.target} mensual
            </label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500">
                $
              </span>
              <input
                id="category-target"
                type="number"
                inputMode="numeric"
                min="0"
                step="1000"
                value={target}
                onChange={(event) => setTarget(event.target.value)}
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-8 pr-3 text-slate-900 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </div>
            {!isValid && (
              <p className="mt-2 text-sm text-rose-600">
                Ingresá un monto de 0 o más.
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-700">
                Categoría activa
              </p>
              <p className="text-xs text-slate-500">
                {switchDisabled
                  ? `Llegaste al máximo de ${maxActive} categorías activas.`
                  : "Las inactivas no suman en los totales."}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={active}
              aria-label="Categoría activa"
              disabled={switchDisabled}
              onClick={() => setActive((current) => !current)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition disabled:cursor-not-allowed disabled:opacity-50 ${
                active ? "bg-emerald-500" : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  active ? "translate-x-5" : ""
                }`}
              />
            </button>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
