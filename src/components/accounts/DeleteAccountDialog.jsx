import Modal from "./Modal";

export default function DeleteAccountDialog({ account, transactionCount, onConfirm, onClose }) {
  return (
    <Modal title="Eliminar cuenta" onClose={onClose}>
      <p className="text-slate-600">
        Vas a eliminar <strong className="text-slate-900">{account.name}</strong>.
        {transactionCount > 0 &&
          ` Sus ${transactionCount} movimientos se mantienen en tu historial, pero ya no van a estar asociados a una cuenta.`}{" "}
        Si solo querés dejar de usarla, podés desactivarla.
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-500"
        >
          Eliminar cuenta
        </button>
      </div>
    </Modal>
  );
}