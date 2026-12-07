import { ChevronRight, Pencil, Power, Trash2 } from "lucide-react";
import {
  ACCOUNT_COLORS,
  ACCOUNT_ICONS,
  ACCOUNT_TYPES,
  formatDate,
} from "../../utils/accountUtils";

const actionBtn =
  "p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors";

function AccountActions({ account, onEdit, onToggle, onDelete }) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => onEdit(account)}
        className={actionBtn}
        aria-label={`Editar ${account.name}`}
        title="Editar"
      >
        <Pencil size={16} />
      </button>
      <button
        type="button"
        onClick={() => onToggle(account)}
        className={actionBtn}
        aria-label={`${account.active ? "Desactivar" : "Habilitar"} ${account.name}`}
        title={account.active ? "Desactivar" : "Habilitar"}
      >
        <Power size={16} />
      </button>
      <button
        type="button"
        onClick={() => onDelete(account)}
        className={`${actionBtn} hover:!bg-red-50 hover:!text-red-600`}
        aria-label={`Eliminar ${account.name}`}
        title="Eliminar"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export default function AccountCard({
  account,
  transactions,
  variant = "card",
  onOpen,
  onEdit,
  onToggle,
  onDelete,
}) {
  const { Icon } = ACCOUNT_ICONS[account.icon] ?? ACCOUNT_ICONS.wallet;
  const color = ACCOUNT_COLORS[account.color] ?? ACCOUNT_COLORS.slate;
  const typeLabel = ACCOUNT_TYPES[account.type].label;
  const subtitle = account.entity
    ? `${typeLabel} de ${account.entity}`
    : typeLabel;

  const count = transactions.length;
  const stats =
    count === 0
      ? "Sin movimientos"
      : `${count} ${count === 1 ? "movimiento" : "movimientos"}, último el ${formatDate(transactions[0].date)}`;

  const badge = !account.active && (
    <span className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
      Inactiva
    </span>
  );

  const identity = (
    <>
      <span
        className={`h-11 w-11 shrink-0 rounded-xl flex items-center justify-center ${color.soft}`}
      >
        <Icon size={22} />
      </span>
      <span className="flex-1 min-w-0">
        <span className="flex items-center gap-2">
          <span className="font-semibold text-slate-900 truncate">
            {account.name}
          </span>
          {badge}
        </span>
        <span className="block text-sm text-slate-500 truncate">
          {variant === "row" ? `${subtitle}. ${stats}` : subtitle}
        </span>
      </span>
    </>
  );

  const opacity = account.active ? "" : "opacity-70";

  if (variant === "row") {
    return (
      <article
        className={`flex items-center gap-2 bg-white rounded-xl border border-slate-200 pr-2 ${opacity}`}
      >
        <button
          type="button"
          onClick={() => onOpen(account)}
          className="flex flex-1 min-w-0 items-center gap-3 p-4 text-left rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {identity}
        </button>
        <AccountActions
          account={account}
          onEdit={onEdit}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      </article>
    );
  }

  return (
    <article
      className={`flex flex-col gap-4 bg-white rounded-2xl border border-slate-200 p-5 ${opacity}`}
    >
      <button
        type="button"
        onClick={() => onOpen(account)}
        className="flex items-start gap-3 text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        {identity}
        <ChevronRight size={18} className="mt-3 shrink-0 text-slate-400" />
      </button>
      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <p className="text-sm text-slate-500">{stats}</p>
        <AccountActions
          account={account}
          onEdit={onEdit}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      </div>
    </article>
  );
}
