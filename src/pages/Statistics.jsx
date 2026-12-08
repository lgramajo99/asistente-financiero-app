import { useMemo, useState } from "react";
import { transactions } from "../data/dataApp";
import PeriodFilter from "../components/statistics/PeriodFilter.jsx";
import SummaryCards from "../components/statistics/SummaryCards.jsx";
import EvolutionChart from "../components/statistics/EvolutionChart.jsx";
import {
  fechaDeReferencia,
  rangoDelPeriodo,
  calcularTotales,
  armarSerie,
} from "../components/statistics/utils";

export default function Statistics() {
  const [periodo, setPeriodo] = useState("mes");

  const { totales, serie } = useMemo(() => {
    const rango = rangoDelPeriodo(periodo, fechaDeReferencia(transactions));
    return {
      totales: calcularTotales(transactions, rango),
      serie: armarSerie(transactions, periodo, rango),
    };
  }, [periodo]);

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Estadísticas</h1>
          <p className="text-sm text-gray-500">
            Mirá cómo vienen tus ingresos y gastos.
          </p>
        </div>
        <PeriodFilter value={periodo} onChange={setPeriodo} />
      </header>

      <SummaryCards {...totales} />
      <EvolutionChart datos={serie} />
    </div>
  );
}
