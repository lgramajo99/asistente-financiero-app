import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { formatearPesos } from "../statistics/utils.js";

export default function SummaryCards({ ingresos, gastos, balance }) {
  const items = [
    {
      titulo: "Ingresos",
      valor: ingresos,
      Icono: TrendingUp,
      colorIcono: "bg-emerald-50 text-emerald-600",
      colorValor: "text-gray-900",
    },
    {
      titulo: "Gastos",
      valor: gastos,
      Icono: TrendingDown,
      colorIcono: "bg-rose-50 text-rose-600",
      colorValor: "text-gray-900",
    },
    {
      titulo: "Balance",
      valor: balance,
      Icono: Wallet,
      colorIcono: "bg-indigo-50 text-indigo-600",
      colorValor: balance < 0 ? "text-rose-600" : "text-gray-900",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {items.map(({ titulo, valor, Icono, colorIcono, colorValor }) => (
        <div
          key={titulo}
          className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5"
        >
          <div className={`rounded-xl p-3 ${colorIcono}`}>
            <Icono size={22} />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-gray-500">{titulo}</p>
            <p className={`truncate text-xl font-semibold ${colorValor}`}>
              {formatearPesos(valor)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
