import { LayoutGrid, List } from "lucide-react";

const OPTIONS = [
  { value: "grid", label: "Ver en grilla", Icon: LayoutGrid },
  { value: "list", label: "Ver en lista", Icon: List },
];

export function ViewToggle({ value, onChange }) {
  return (
    <div
      role="group"
      aria-label="Vista de categorías"
      className="hidden rounded-xl bg-slate-100 p-1 lg:inline-flex"
    >
      {OPTIONS.map(({ value: optionValue, label, Icon }) => {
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
