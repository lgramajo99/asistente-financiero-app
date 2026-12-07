const OPTIONS = [
  { value: "expense", label: "Gastos" },
  { value: "income", label: "Ingresos" },
];

export function TypeTabs({ value, onChange }) {
  return (
    <div
      role="group"
      aria-label="Tipo de categoría"
      className="inline-flex rounded-xl bg-slate-100 p-1"
    >
      {OPTIONS.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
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
