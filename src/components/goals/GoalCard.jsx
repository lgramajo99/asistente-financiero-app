import { Pencil, Trash2, Check, RotateCcw, CalendarDays } from "lucide-react";
import {
  formatearPesos,
  formatearFecha,
  porcentaje,
  tiempoRestante,
  ahorroMensual,
} from "./utils";

const botonIcono =
  "rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500";

// `lista` solo cambia el diseño en pantallas grandes; en móvil siempre es una columna.
export default function GoalCard({
  goal,
  lista,
  onAportar,
  onEditar,
  onEliminar,
  onAlternar,
}) {
  const completado = goal.status === "completed";
  const pct = porcentaje(goal);
  const tiempo = tiempoRestante(goal.targetDate);
  const ahorro = completado ? null : ahorroMensual(goal);

  return (
    <article
      className={`rounded-2xl border border-gray-200 bg-white p-5 ${
        lista ? "lg:flex lg:items-center lg:gap-6" : ""
      }`}
    >
      <div className={lista ? "lg:w-64 lg:shrink-0" : ""}>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900">{goal.name}</h3>
          {completado && (
            <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
              Completado
            </span>
          )}
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
          <CalendarDays size={14} />
          {formatearFecha(goal.targetDate)}
        </p>
        {!completado && (
          <p
            className={`text-sm ${tiempo.vencido ? "text-rose-600" : "text-gray-500"}`}
          >
            {tiempo.texto}
          </p>
        )}
      </div>

      <div className={`mt-4 ${lista ? "lg:mt-0 lg:flex-1" : ""}`}>
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-semibold text-gray-900">
            {formatearPesos(goal.currentAmount)}
          </span>
          <span className="text-gray-500">
            de {formatearPesos(goal.targetAmount)}
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progreso de ${goal.name}`}
          className="mt-2 h-2.5 overflow-hidden rounded-full bg-gray-100"
        >
          <div
            className={`h-full rounded-full ${completado ? "bg-emerald-500" : "bg-indigo-600"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-1 text-right text-xs text-gray-500">{pct}%</p>
      </div>

      <div className={`mt-3 ${lista ? "lg:mt-0 lg:w-48 lg:shrink-0" : ""}`}>
        {ahorro && (
          <>
            <p className="text-xs text-gray-500">Para llegar a tiempo</p>
            <p className="text-sm font-semibold text-gray-900">
              {formatearPesos(ahorro.monto)}{" "}
              {ahorro.meses === 1 ? "este mes" : "por mes"}
            </p>
          </>
        )}
        {!completado && !ahorro && tiempo.vencido && (
          <p className="text-xs text-gray-500">
            Editá la fecha límite para recalcular.
          </p>
        )}
      </div>

      <div
        className={`mt-4 flex items-center gap-1 ${lista ? "lg:mt-0 lg:shrink-0" : ""}`}
      >
        {completado ? (
          <button
            type="button"
            onClick={() => onAlternar(goal)}
            className="mr-auto flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <RotateCcw size={16} />
            Reabrir
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onAportar(goal)}
            className="mr-auto rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Aportar
          </button>
        )}
        {!completado && (
          <button
            type="button"
            onClick={() => onAlternar(goal)}
            aria-label="Marcar como completado"
            title="Marcar como completado"
            className={botonIcono}
          >
            <Check size={18} />
          </button>
        )}
        <button
          type="button"
          onClick={() => onEditar(goal)}
          aria-label="Editar"
          title="Editar"
          className={botonIcono}
        >
          <Pencil size={18} />
        </button>
        <button
          type="button"
          onClick={() => onEliminar(goal)}
          aria-label="Eliminar"
          title="Eliminar"
          className={`${botonIcono} hover:text-rose-600`}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </article>
  );
}
