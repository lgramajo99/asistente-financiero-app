import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
// Pages
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import ErrorPage from "./pages/Errorpage";
import Categories from "./pages/Categories";
import Accounts from "./pages/Accounts";
import Budgets from "./pages/Budgets";
import Statistics from "./pages/Statistics";
import Goals from "./pages/Goals";

function App() {
  return (
    <section className="min-h-screen">
      <Sidebar whatsappUrl="https://wa.me/1234567890" />

      <main className="min-h-screen bg-slate-50 pt-16 lg:ml-64 lg:pt-0">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/movimientos" element={<Transactions />} />
          <Route path="/categorias" element={<Categories />} />
          <Route path="/presupuestos" element={<Budgets />} />
          <Route path="/estadisticas" element={<Statistics />} />
          <Route path="/objetivos" element={<Goals />} />
          <Route path="/cuentas" element={<Accounts />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>
    </section>
  );
}

export default App;
