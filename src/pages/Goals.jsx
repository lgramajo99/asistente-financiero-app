import { useMemo, useState, useCallback } from "react";
import { Plus, LayoutGrid, List } from "lucide-react";
import { financialGoals } from "../data/dataApp";
import GoalCard from "../components/goals/GoalCard";
import GoalFormModal from "../components/goals/GoalFormModal";
import ContributeModal from "../components/goals/ContributeModal";
import Modal from "../components/goals/Modal";
import {
  normalizarEstado,
  ordenarObjetivos,
} from "../components/goals/utils";

export default function Goals() {
  const [goals, setGoals] = useState(financialGoals);
  const [vista, setVista] = useState("grilla"); // solo se elige en pantallas grandes
  const [modal, setModal] = useState(null); // { tipo: 'form' | 'aporte' | 'eliminar', goal? }

  const cerrar = useCallback(() => setModal(null), []);
  const ordenados = useMemo(() => ordenarObjetivos(goals), [goals]);

  const guardar = (datos) => {
    const ahora = new Date().toISOString();
    if (modal.goal) {
      setGoals((prev) =>
        prev.map((g) =>
          g.id === modal.goal.id
            ? normalizarEstado({ ...g, ...datos, updatedAt: ahora })
            : g,
        ),
      );
    } else {
      const nuevo = {
        id: `goal_${Date.now()}`,
        userId: goals[0]?.userId ?? "user_1",
        ...datos,
        status: "in_progress",
        createdAt: ahora,
        updatedAt: ahora,
      };
      setGoals((prev) => [...prev, normalizarEstado(nuevo)]);
    }
    cerrar();
  };

  const aportar = (monto) => {
    const ahora = new Date().toISOString();
    setGoals((prev) =>
      prev.map((g) =>
        g.id === modal.goal.id
          ? normalizarEstado({
              ...g,
              currentAmount: g.currentAmount + monto,
              updatedAt: ahora,
            })
          : g,
      ),
    );
    cerrar();
  };

  const alternarCompletado = (goal) => {
    const ahora = new Date().toISOString();
    const status = goal.status === "completed" ? "in_progress" : "completed";
    setGoals((prev) =>
      prev.map((g) =>
        g.id === goal.id ? { ...g, status, updatedAt: ahora } : g,
      ),
    );
  };

  const eliminar = () => {
    setGoals((prev) => prev.filter((g) => g.id !== modal.goal.id));
    cerrar();
  };

  const contenedor =
    vista === "grilla"
      ? "grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3"
      : "flex flex-col gap-4";

  const botonVista = (id, Icono, etiqueta) => (
    <button
      type="button"
      onClick={() => setVista(id)}
      aria-pressed={vista === id}
      aria-label={etiqueta}
      title={etiqueta}
      className={`rounded-lg p-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
        vista === id
          ? "bg-white text-gray-900 shadow-sm"
          : "text-gray-500 hover:text-gray-900"
      }`}
    >
      <Icono size={18} />
    </button>
  );

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Objetivos</h1>
          <p className="text-sm text-gray-500">
            Ahorrá para lo que querés lograr.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden gap-1 rounded-xl bg-gray-100 p-1 lg:flex">
            {botonVista("grilla", LayoutGrid, "Ver en grilla")}
            {botonVista("lista", List, "Ver en lista")}
          </div>
          <button
            type="button"
            onClick={() => setModal({ tipo: "form" })}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:flex-none"
          >
            <Plus size={18} />
            Nuevo objetivo
          </button>
        </div>
      </header>

      {ordenados.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-300 py-16 text-center text-sm text-gray-500">
          Todavía no tenés objetivos. Creá el primero con “Nuevo objetivo”.
        </p>
      ) : (
        <div className={contenedor}>
          {ordenados.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              lista={vista === "lista"}
              onAportar={(g) => setModal({ tipo: "aporte", goal: g })}
              onEditar={(g) => setModal({ tipo: "form", goal: g })}
              onEliminar={(g) => setModal({ tipo: "eliminar", goal: g })}
              onAlternar={alternarCompletado}
            />
          ))}
        </div>
      )}

      {modal?.tipo === "form" && (
        <GoalFormModal goal={modal.goal} onSave={guardar} onClose={cerrar} />
      )}
      {modal?.tipo === "aporte" && (
        <ContributeModal goal={modal.goal} onSave={aportar} onClose={cerrar} />
      )}
      {modal?.tipo === "eliminar" && (
        <Modal titulo="Eliminar objetivo" onClose={cerrar}>
          <p className="text-sm text-gray-600">
            ¿Seguro que querés eliminar “{modal.goal.name}”? Esta acción no se
            puede deshacer.
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <button
              type="button"
              onClick={cerrar}
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={eliminar}
              className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
            >
              Eliminar
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
