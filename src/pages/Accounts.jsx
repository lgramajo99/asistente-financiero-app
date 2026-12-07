import { useMemo, useState } from "react";
import { LayoutGrid, List, Plus, Wallet } from "lucide-react";
import { accounts as initialAccounts, recentTransactions } from "../data/data";
import AccountCard from "../components/accounts/AccountCard";
import AccountForm from "../components/accounts/AccountForm";
import AccountTransactionsModal from "../components/accounts/AccountTransactionsModal";
import DeleteAccountDialog from "../components/accounts/DeleteAccountDialog";
import { groupTransactionsByAccount, slugify } from "../utils/accountUtils";

const FILTERS = [
  { id: "all", label: "Todas" },
  { id: "bank", label: "Bancos" },
  { id: "wallet", label: "Billeteras" },
];

export default function Accounts() {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [filter, setFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid"); // en móvil siempre se ve como lista
  const [modal, setModal] = useState(null); // { kind: "form" | "transactions" | "delete", id }

  const transactionsByAccount = useMemo(
    () => groupTransactionsByAccount(recentTransactions),
    []
  );
  const txFor = (account) => transactionsByAccount[account.linkName] ?? [];

  const visible = accounts.filter((a) => filter === "all" || a.type === filter);
  const selected = modal?.id ? accounts.find((a) => a.id === modal.id) : null;
  const closeModal = () => setModal(null);

  const handleSave = (data) => {
    if (selected) {
      setAccounts((prev) => prev.map((a) => (a.id === selected.id ? { ...a, ...data } : a)));
    } else {
      setAccounts((prev) => [
        ...prev,
        { ...data, id: `${slugify(data.name)}-${Date.now()}`, linkName: data.name, active: true },
      ]);
    }
    closeModal();
  };

  const handleToggle = (account) =>
    setAccounts((prev) =>
      prev.map((a) => (a.id === account.id ? { ...a, active: !a.active } : a))
    );

  const handleDelete = () => {
    setAccounts((prev) => prev.filter((a) => a.id !== selected.id));
    closeModal();
  };

  const cardProps = (account, variant) => ({
    key: account.id,
    account,
    variant,
    transactions: txFor(account),
    onOpen: (a) => setModal({ kind: "transactions", id: a.id }),
    onEdit: (a) => setModal({ kind: "form", id: a.id }),
    onToggle: handleToggle,
    onDelete: (a) => setModal({ kind: "delete", id: a.id }),
  });

  const showGrid = viewMode === "grid";

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
      <header className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Cuentas</h1>
          <p className="text-slate-500 mt-1">
            Los bancos y billeteras donde registrás tus movimientos.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModal({ kind: "form", id: null })}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500"
        >
          <Plus size={16} />
          Nueva cuenta
        </button>
      </header>

      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="inline-flex rounded-lg bg-slate-100 p-1" role="tablist" aria-label="Filtrar por tipo">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                filter === f.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="hidden lg:inline-flex rounded-lg bg-slate-100 p-1" role="group" aria-label="Tipo de vista">
          {[
            { id: "grid", label: "Ver en grilla", Icon: LayoutGrid },
            { id: "list", label: "Ver en lista", Icon: List },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewMode(id)}
              aria-pressed={viewMode === id}
              aria-label={label}
              title={label}
              className={`rounded-md p-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                viewMode === id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 py-16 text-center">
          <Wallet size={32} className="text-slate-400" />
          <p className="text-slate-600">
            {accounts.length === 0
              ? "Todavía no cargaste ninguna cuenta."
              : "No hay cuentas de este tipo."}
          </p>
          <button
            type="button"
            onClick={() => setModal({ kind: "form", id: null })}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            Crear una cuenta
          </button>
        </div>
      ) : (
        <>
          {/* Grilla: solo en pantallas grandes */}
          <div className={showGrid ? "hidden lg:grid lg:grid-cols-2 xl:grid-cols-3 gap-4" : "hidden"}>
            {visible.map((a) => {
              const { key, ...props } = cardProps(a, "card");
              return <AccountCard key={key} {...props} />;
            })}
          </div>
          {/* Lista: siempre en móvil, y en pantalla grande si se elige */}
          <div className={`flex flex-col gap-3 ${showGrid ? "lg:hidden" : ""}`}>
            {visible.map((a) => {
              const { key, ...props } = cardProps(a, "row");
              return <AccountCard key={key} {...props} />;
            })}
          </div>
        </>
      )}

      {modal?.kind === "form" && (
        <AccountForm
          account={selected}
          existingNames={accounts.filter((a) => a.id !== selected?.id).map((a) => a.name)}
          onSave={handleSave}
          onClose={closeModal}
        />
      )}
      {modal?.kind === "transactions" && selected && (
        <AccountTransactionsModal
          account={selected}
          transactions={txFor(selected)}
          onClose={closeModal}
        />
      )}
      {modal?.kind === "delete" && selected && (
        <DeleteAccountDialog
          account={selected}
          transactionCount={txFor(selected).length}
          onConfirm={handleDelete}
          onClose={closeModal}
        />
      )}
    </div>
  );
}