import { useState } from "react";
import Modal from "./Modal";

const inputClase =
  "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30";

function Campo({ etiqueta, error, children }) {
  return (
    <label className="block text-sm font-medium text-gray-700">
      {etiqueta}
      {children}
      {error && (
        <span className="mt-1 block text-xs font-normal text-rose-600">
          {error}
        </span>
      )}
    </label>
  );
}

export default function GoalFormModal({ goal, onSave, onClose }) {
  const editando = Boolean(goal);
  const [nombre, setNombre] = useState(goal?.name ?? "");
  const [meta, setMeta] = useState(goal?.targetAmount ?? "");
  const [actual, setActual] = useState(goal?.currentAmount ?? 0);
  const [fecha, setFecha] = useState(goal?.targetDate ?? "");
  const [errores, setErrores] = useState({});

  const enviar = (e) => {
    e.preventDefault();
    const nuevos = {};
    if (!nombre.trim()) nuevos.nombre = "Poné un nombre para el objetivo.";
    if (!(Number(meta) > 0))
      nuevos.meta = "La meta tiene que ser mayor a cero.";
    if (actual === "" || Number(actual) < 0)
      nuevos.actual = "El monto ahorrado no puede ser negativo.";
    if (!fecha) nuevos.fecha = "Elegí una fecha límite.";
    setErrores(nuevos);
    if (Object.keys(nuevos).length) return;

    onSave({
      name: nombre.trim(),
      targetAmount: Number(meta),
      currentAmount: Number(actual),
      targetDate: fecha,
    });
  };

  return (
    <Modal
      titulo={editando ? "Editar objetivo" : "Nuevo objetivo"}
      onClose={onClose}
    >
      <form onSubmit={enviar} className="space-y-4" noValidate>
        <Campo etiqueta="Nombre" error={errores.nombre}>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Vacaciones"
            autoFocus
            className={inputClase}
          />
        </Campo>

        <div className="grid grid-cols-2 gap-3">
          <Campo etiqueta="Meta ($)" error={errores.meta}>
            <input
              type="number"
              inputMode="numeric"
              min="0"
              value={meta}
              onChange={(e) => setMeta(e.target.value)}
              className={inputClase}
            />
          </Campo>
          <Campo etiqueta="Ahorrado ($)" error={errores.actual}>
            <input
              type="number"
              inputMode="numeric"
              min="0"
              value={actual}
              onChange={(e) => setActual(e.target.value)}
              className={inputClase}
            />
          </Campo>
        </div>

        <Campo etiqueta="Fecha límite" error={errores.fecha}>
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            className={inputClase}
          />
        </Campo>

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
            {editando ? "Guardar cambios" : "Crear objetivo"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
