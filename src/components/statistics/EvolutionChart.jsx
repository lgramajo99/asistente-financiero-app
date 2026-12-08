import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { formatearPesos, formatearCompacto } from "../statistics/utils.js";

const COLOR_INGRESOS = "#10b981";
const COLOR_GASTOS = "#f43f5e";

export default function EvolutionChart({ datos }) {
  const hayDatos = datos.some((d) => d.ingresos > 0 || d.gastos > 0);

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5">
      <h2 className="mb-4 text-base font-semibold text-gray-900">
        Ingresos y gastos
      </h2>

      {!hayDatos ? (
        <p className="py-16 text-center text-sm text-gray-500">
          No hay movimientos en este período.
        </p>
      ) : (
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={datos} barGap={2}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e5e7eb"
                vertical={false}
              />
              <XAxis
                dataKey="nombre"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "#6b7280" }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={48}
                tick={{ fontSize: 12, fill: "#6b7280" }}
                tickFormatter={formatearCompacto}
              />
              <Tooltip
                formatter={(valor) => formatearPesos(valor)}
                cursor={{ fill: "#f3f4f6" }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 13 }} />
              <Bar
                dataKey="ingresos"
                name="Ingresos"
                fill={COLOR_INGRESOS}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="gastos"
                name="Gastos"
                fill={COLOR_GASTOS}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
