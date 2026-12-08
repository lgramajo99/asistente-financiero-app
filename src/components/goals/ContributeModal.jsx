import { useState } from "react";
import Modal from "./Modal";
import { formatearPesos } from "./utils";

export default function ContributeModal({ goal, onSave, onClose }) {
  const [monto, setMonto] = useState("");
  const [error, setError] = useState("");
  const faltante = Math.max(goal.targetAmount - goal.currentAmount, 0);

  const enviar = (e) => {
    e.preventDefault();
    if (!(Number(monto) > 0)) {
      setError("Ingresá un monto mayor a cero.");
      return;
    }
    onSave(Number(monto));
  };

  return (
    <Modal titulo={`Aportar a ${goal.name}`} onClose={onClose}>
      <form onSubmit={enviar} className="space-y-4" noValidate>
        <p className="text-sm text-gray-500">
          Llevás {formatearPesos(goal.currentAmount)} de{" "}
          {formatearPesos(goal.targetAmount)}.
          {faltante > 0 && ` Te faltan ${formatearPesos(faltante)}.`}
        </p>

        <label className="block text-sm font-medium text-gray-700">
          Monto del aporte ($)
          <input
            type="number"
            inputMode="numeric"
            min="0"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            autoFocus
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
          {error && (
            <span className="mt-1 block text-xs font-normal text-rose-600">
              {error}
            </span>
          )}
        </label>

        {faltante > 0 && (
          <button
            type="button"
            onClick={() => setMonto(String(faltante))}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 focus:outline-none focus-visible:underline"
          >
            Completar lo que falta
          </button>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Registrar aporte
          </button>
        </div>
      </form>
    </Modal>
  );
}
