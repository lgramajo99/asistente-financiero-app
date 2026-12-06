import {
  Briefcase,
  Coins,
  Fuel,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  MoreHorizontal,
  Pencil,
  PawPrint,
  Repeat,
  ShoppingCart,
  Store,
  Tag,
  Ticket,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  categoryColors,
  formatARS,
  getProgress,
  typeLabels,
} from "../../utils/categories";

const icons = {
  "shopping-cart": ShoppingCart,
  fuel: Fuel,
  zap: Zap,
  home: Home,
  "heart-pulse": HeartPulse,
  ticket: Ticket,
  "graduation-cap": GraduationCap,
  repeat: Repeat,
  more: MoreHorizontal,
  "paw-print": PawPrint,
  briefcase: Briefcase,
  store: Store,
  landmark: Landmark,
  coins: Coins,
  "trending-up": TrendingUp,
};

export function CategoryIcon({ icon, color }) {
  const Icon = icons[icon] ?? Tag;
  const style = categoryColors[color] ?? categoryColors.slate;

  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.soft}`}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </div>
  );
}

function ProgressBar({ category }) {
  const { percent, rawPercent, barClass } = getProgress(category);

  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
      role="progressbar"
      aria-valuenow={rawPercent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Avance de ${category.name}`}
    >
      <div
        className={`h-full rounded-full transition-all ${barClass}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

function EditButton({ category, onEdit }) {
  return (
    <button
      type="button"
      onClick={() => onEdit(category)}
      aria-label={`Editar ${category.name}`}
      className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      <Pencil className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

export function CategoryCard({ category, onEdit }) {
  const { name, type, icon, color, amount, target, active } = category;
  const { rawPercent } = getProgress(category);
  const labels = typeLabels[type];

  return (
    <article
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md ${
        active ? "" : "opacity-60"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <CategoryIcon icon={icon} color={color} />
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-slate-900">{name}</h3>
            {!active && (
              <span className="text-xs font-medium text-slate-500">
                Inactiva
              </span>
            )}
          </div>
        </div>
        <EditButton category={category} onEdit={onEdit} />
      </div>

      <div className="mt-5">
        <p className="text-2xl font-bold text-slate-900">{formatARS(amount)}</p>
        <p className="text-sm text-slate-500">{labels.amount} este mes</p>
      </div>

      <div className="mt-4 space-y-2">
        <ProgressBar category={category} />
        <div className="flex justify-between text-xs text-slate-500">
          <span>
            {rawPercent}% {labels.of}
          </span>
          <span>{formatARS(target)}</span>
        </div>
      </div>
    </article>
  );
}

export function CategoryListItem({ category, onEdit }) {
  const { name, type, icon, color, amount, target, active } = category;
  const { rawPercent } = getProgress(category);
  const labels = typeLabels[type];

  return (
    <li
      className={`flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm ${
        active ? "" : "opacity-60"
      }`}
    >
      <CategoryIcon icon={icon} color={color} />

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="truncate font-medium text-slate-900">
            {name}
            {!active && (
              <span className="ml-2 text-xs font-normal text-slate-500">
                Inactiva
              </span>
            )}
          </h3>
          <p className="shrink-0 text-sm font-semibold text-slate-900">
            {formatARS(amount)}
          </p>
        </div>

        <div className="mt-2">
          <ProgressBar category={category} />
        </div>

        <p className="mt-1.5 text-xs text-slate-500">
          {rawPercent}% {labels.of} ({formatARS(target)})
        </p>
      </div>

      <EditButton category={category} onEdit={onEdit} />
    </li>
  );
}
