import { useEffect, useMemo, useState } from "react";
import { LayoutGrid, List, Search } from "lucide-react";
import { categories as rawCategories } from "../data/dataApp";
import {
  CURRENT_PERIOD,
  getAmountsByCategory,
  getTargetsByCategory,
} from "../utils/categorySelectors";
import {
  MAX_ACTIVE,
  formatARS,
  normalizeText,
  typeLabels,
} from "../utils/categories";
import {
  CategoryCard,
  CategoryListItem,
} from "../components/categories/CategoryItems";
import CategoryEditModal from "../components/categories/CategoryEditModal";

// ---------- piezas chicas ----------

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

const typeOptions = [
  { value: "expense", label: "Gastos" },
  { value: "income", label: "Ingresos" },
];

function TypeTabs({ value, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Tipo de categoría"
      className="inline-flex rounded-xl bg-slate-100 p-1"
    >
      {typeOptions.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option.value)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
              selected
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

const viewOptions = [
  { value: "grid", label: "Ver en grilla", Icon: LayoutGrid },
  { value: "list", label: "Ver en lista", Icon: List },
];

function ViewToggle({ value, onChange }) {
  return (
    <div className="hidden rounded-xl bg-slate-100 p-1 lg:inline-flex">
      {viewOptions.map(({ value: optionValue, label, Icon }) => {
        const selected = optionValue === value;
        return (
          <button
            key={optionValue}
            type="button"
            onClick={() => onChange(optionValue)}
            aria-label={label}
            aria-pressed={selected}
            className={`rounded-lg p-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
              selected
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

function Summary({ categories, type }) {
  const active = categories.filter((c) => c.active);
  const withTarget = active.filter((c) => c.target > 0);

  const totalAmount = active.reduce((sum, c) => sum + c.amount, 0);
  const totalTarget = withTarget.reduce((sum, c) => sum + c.target, 0);
  const amountInTargets = withTarget.reduce((sum, c) => sum + c.amount, 0);
  const remaining = Math.max(totalTarget - amountInTargets, 0);

  const labels = typeLabels[type];

  const stats = [
    { label: `Total ${labels.amount.toLowerCase()}`, value: totalAmount },
    { label: `${labels.target} mensual`, value: totalTarget },
    {
      label: type === "expense" ? "Disponible" : "Falta para la meta",
      value: remaining,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-slate-500">{stat.label}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {formatARS(stat.value)}
          </p>
        </div>
      ))}
    </div>
  );
}

// ---------- página ----------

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
  const activeCount = categoriesOfType.filter((c) => c.active).length;

  const visibleCategories = useMemo(() => {
    const search = normalizeText(query.trim());
    return categoriesOfType
      .filter((c) => normalizeText(c.name).includes(search))
      .sort((a, b) => Number(b.active) - Number(a.active));
  }, [categoriesOfType, query]);

  const handleSave = (id, { target, active }) => {
    setCategories((current) =>
      current.map((c) => (c.id === id ? { ...c, target, active } : c)),
    );
    setEditing(null);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-6 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Categorías</h1>
        <p className="mt-1 text-sm text-slate-500">
          Mirá en qué gastás y de dónde te llega la plata, este mes.
        </p>
      </header>

      <Summary categories={categoriesOfType} type={type} />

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
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </div>
            <ViewToggle value={view} onChange={setView} />
          </div>
        </div>

        <p className="text-sm text-slate-500">
          {activeCount} de {MAX_ACTIVE[type]} categorías activas
        </p>

        {visibleCategories.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
            No encontramos categorías con ese nombre. Probá con otra palabra.
          </p>
        ) : showGrid ? (
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
            {visibleCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onEdit={setEditing}
              />
            ))}
          </div>
        ) : (
          <ul className="space-y-3">
            {visibleCategories.map((category) => (
              <CategoryListItem
                key={category.id}
                category={category}
                onEdit={setEditing}
              />
            ))}
          </ul>
        )}
      </section>

      {editing && (
        <CategoryEditModal
          key={editing.id}
          category={editing}
          canActivate={activeCount < MAX_ACTIVE[editing.type]}
          maxActive={MAX_ACTIVE[editing.type]}
          onClose={() => setEditing(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
