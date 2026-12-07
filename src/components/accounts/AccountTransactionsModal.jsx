import Modal from "./Modal";
import { formatCurrency, formatDate } from "../../utils/accountUtils";

const amountStyle = (t) =>
  t.type === "income" ? "text-emerald-600" : t.type === "transfer" ? "text-sky-600" : "text-slate-900";

export default function AccountTransactionsModal({ account, transactions, onClose }) {
  return (
    <Modal title={`Movimientos de ${account.name}`} onClose={onClose} size="lg">
      {transactions.length === 0 ? (
        <p className="py-8 text-center text-slate-500">
          Todavía no hay movimientos con esta cuenta.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {transactions.map((t) => (
            <li key={t.id} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0">
                <p className="font-medium text-slate-900 truncate">{t.description}</p>
                <p className="text-sm text-slate-500 truncate">
                  {t.category}, {formatDate(t.date)}
                </p>
              </div>
              <p className={`shrink-0 font-semibold tabular-nums ${amountStyle(t)}`}>
                {t.amount > 0 ? "+" : "−"} {formatCurrency(Math.abs(t.amount))}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}