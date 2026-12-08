import { PERIODOS } from "../statistics/utils.js";

export default function PeriodFilter({ value, onChange }) {
  return (
    <div
      role="group"
      aria-label="Período"
      className="grid grid-cols-4 gap-1 rounded-xl bg-gray-100 p-1 sm:inline-grid"
    >
      {PERIODOS.map(({ id, label }) => {
        const activo = value === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-pressed={activo}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              activo
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
