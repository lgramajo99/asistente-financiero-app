import { useCallback, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { categories as rawCategories } from "../data/dataApp";
import {
  CURRENT_PERIOD,
  getAmountsByCategory,
  getTargetsByCategory,
} from "../utils/categorySelectors";
import { MAX_ACTIVE, normalizeText } from "../utils/categories";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { TypeTabs } from "../components/categories/TypeTabs";
import { ViewToggle } from "../components/categories/ViewToggle";
import { CategorySummary } from "../components/categories/CategorySummary";
import {
  CategoryCard,
  CategoryListItem,
} from "../components/categories/CategoryItems";
import CategoryEditModal from "../components/categories/CategoryEditModal";

export default function Categories() {
  // Estado local: target editable por el usuario.
  // Los targets iniciales vienen de `budgets` (solo egresos); para
  // ingresos sin budget arrancan en 0 y el usuario puede setearlos.
  const [categories, setCategories] = useState(() => {
    const initialTargets = getTargetsByCategory(CURRENT_PERIOD);
    return rawCategories.map((cat) => ({
      ...cat,
      target: initialTargets[cat.id] ?? 0,
    }));
  });

  const [type, setType] = useState("expense");
  const [view, setView] = useState("grid");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);

  // Foco restaurado al cerrar el modal (a11y).
  const lastEditTriggerRef = useRef(null);

  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const showGrid = isDesktop && view === "grid";

  // Montos derivados una sola vez (transactions es estático en la demo).
  const amounts = useMemo(() => getAmountsByCategory(CURRENT_PERIOD), []);

  const categoriesWithStats = useMemo(
    () =>
      categories.map((cat) => ({
        ...cat,
        amount: amounts[cat.id] ?? 0,
      })),
    [categories, amounts],
  );

  const categoriesOfType = useMemo(
    () => categoriesWithStats.filter((c) => c.type === type),
    [categoriesWithStats, type],
  );

  const activeCount = useMemo(
    () => categoriesOfType.filter((c) => c.active).length,
    [categoriesOfType],
  );

  // Cuenta de activas del tipo que se está editando.
  // No usamos `activeCount` porque, aunque hoy `editing.type === type`,
  // el modal no atrapa foco y el usuario podría cambiar de tab antes de
  // guardar. Calcularlo desde `editing.type` elimina esa fragilidad.
  const activeForEditingType = useMemo(() => {
    if (!editing) return 0;
    return categoriesWithStats.filter(
      (c) => c.type === editing.type && c.active,
    ).length;
  }, [categoriesWithStats, editing]);

  const visibleCategories = useMemo(() => {
    const search = normalizeText(query.trim());
    return categoriesOfType
      .filter((c) => normalizeText(c.name).includes(search))
      .sort((a, b) => {
        // Activas primero, luego alfabético (locale-aware).
        if (a.active !== b.active) return Number(b.active) - Number(a.active);
        return a.name.localeCompare(b.name, "es");
      });
  }, [categoriesOfType, query]);

  const handleEdit = useCallback((category) => {
    lastEditTriggerRef.current = document.activeElement;
    setEditing(category);
  }, []);

  // Restaurar foco tras cerrar: sin esto, el usuario de teclado
  // queda con el foco en el body.
  const restoreFocus = useCallback(() => {
    requestAnimationFrame(() => {
      lastEditTriggerRef.current?.focus();
    });
  }, []);

  const handleClose = useCallback(() => {
    setEditing(null);
    restoreFocus();
  }, [restoreFocus]);

  const handleSave = useCallback(
    (id, { target, active }) => {
      setCategories((current) =>
        current.map((c) => (c.id === id ? { ...c, target, active } : c)),
      );
      setEditing(null);
      restoreFocus();
    },
    [restoreFocus],
  );

  const handleClearQuery = useCallback(() => setQuery(""), []);

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-6 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Categorías</h1>
        <p className="mt-1 text-sm text-slate-500">
          Mirá en qué gastás y de dónde te llega la plata, este mes.
        </p>
      </header>

      <CategorySummary categories={categoriesOfType} type={type} />

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <TypeTabs value={type} onChange={setType} />

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar categoría"
                aria-label="Buscar categoría"
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
              {query && (
                <button
                  type="button"
                  onClick={handleClearQuery}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <ViewToggle value={view} onChange={setView} />
          </div>
        </div>

        <p className="text-sm text-slate-500">
          {activeCount} de {MAX_ACTIVE[type]} categorías activas
        </p>

        {visibleCategories.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
            {query
              ? "No encontramos categorías con ese nombre. Probá con otra palabra."
              : "No hay categorías para mostrar todavía."}
          </p>
        ) : showGrid ? (
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
            {visibleCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onEdit={handleEdit}
              />
            ))}
          </div>
        ) : (
          <ul className="space-y-3">
            {visibleCategories.map((category) => (
              <CategoryListItem
                key={category.id}
                category={category}
                onEdit={handleEdit}
              />
            ))}
          </ul>
        )}
      </section>

      {editing && (
        <CategoryEditModal
          key={editing.id}
          category={editing}
          canActivate={activeForEditingType < MAX_ACTIVE[editing.type]}
          maxActive={MAX_ACTIVE[editing.type]}
          onClose={handleClose}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
