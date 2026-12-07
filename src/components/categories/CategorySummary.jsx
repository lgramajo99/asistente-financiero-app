import { formatARS, typeLabels } from "../../utils/categories";

export function CategorySummary({ categories, type }) {
  const active = categories.filter((c) => c.active);
  const withTarget = active.filter((c) => c.target > 0);

  const totalAmount = active.reduce((sum, c) => sum + c.amount, 0);
  const totalTarget = withTarget.reduce((sum, c) => sum + c.target, 0);
  const amountInBudgeted = withTarget.reduce((sum, c) => sum + c.amount, 0);
  const remaining = Math.max(totalTarget - amountInBudgeted, 0);

  const labels = typeLabels[type];
  const remainingLabel =
    type === "expense" ? "Disponible" : "Falta para la meta";

  const stats = [
    { label: `Total ${labels.amount.toLowerCase()}`, value: totalAmount },
    { label: `${labels.target} mensual`, value: totalTarget },
    { label: remainingLabel, value: remaining },
  ];

  return (
    <section
      aria-live="polite"
      className="grid grid-cols-1 gap-4 sm:grid-cols-3"
    >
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
    </section>
  );
}