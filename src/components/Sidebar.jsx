import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ArrowLeftRight,
  ChartNoAxesCombined,
  ChevronDown,
  LayoutDashboard,
  Lightbulb,
  Menu,
  MessageCircle,
  Settings,
  Tags,
  Target,
  Trophy,
  Wallet,
  X,
} from "lucide-react";

import logoBalancea from "../assets/logo-balancea-sin-bg.png";
import { users } from "../data/dataApp";

// ---------- config ----------

const NAV_ITEMS = [
  { name: "Inicio", path: "/dashboard", icon: LayoutDashboard },
  { name: "Movimientos", path: "/movimientos", icon: ArrowLeftRight },
  { name: "Categorías", path: "/categorias", icon: Tags },
  { name: "Cuentas", path: "/cuentas", icon: Wallet },
  { name: "Presupuestos", path: "/presupuestos", icon: Target },
  { name: "Estadísticas", path: "/estadisticas", icon: ChartNoAxesCombined },
  { name: "Objetivos", path: "/objetivos", icon: Trophy },
  { name: "Configuración", path: "/configuracion", icon: Settings },
];

// Demo: primer usuario. Cuando exista auth, reemplazar por contexto.
const currentUser = users[0];

// ---------- hooks ----------

function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}

function useEscape(handler, enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") handler();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handler, enabled]);
}

// ---------- subcomponentes internos ----------

function BrandHeader() {
  return (
    <div className="flex items-center px-7 pb-4 pt-16 lg:h-28 lg:py-0">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500">
          <img
            src={logoBalancea}
            alt="Logo BALANCEA"
            className="h-7 w-7 object-contain"
          />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Mis Finanzas</h1>
          <p className="text-xs text-gray-400">Tu asistente financiero</p>
        </div>
      </div>
    </div>
  );
}

function NavList({ onNavigate }) {
  return (
    <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-5">
      {NAV_ITEMS.map(({ name, path, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === "/dashboard"}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
              isActive
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/30"
                : "text-gray-300 hover:bg-white/10 hover:text-white"
            }`
          }
        >
          <Icon size={21} strokeWidth={2} />
          <span>{name}</span>
        </NavLink>
      ))}
    </nav>
  );
}

function HelpCard({ whatsappUrl }) {
  const isEnabled = Boolean(whatsappUrl);

  return (
    <div className="mx-4 mb-6 rounded-2xl border border-white/5 bg-[#202C48] p-4">
      <div className="mb-3 flex items-center gap-2">
        <Lightbulb size={23} className="text-yellow-400" aria-hidden="true" />
        <span className="text-sm font-semibold">¿Necesitás ayuda?</span>
      </div>
      <p className="mb-4 text-xs leading-relaxed text-gray-300">
        Escribile a tu asistente financiero y resolvé tus dudas.
      </p>

      {isEnabled ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-sm font-semibold transition hover:bg-emerald-600"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Abrir WhatsApp
        </a>
      ) : (
        <button
          type="button"
          disabled
          title="Configurar enlace de WhatsApp"
          className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-emerald-500/40 py-2.5 text-sm font-semibold text-white/70"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Abrir WhatsApp
        </button>
      )}
    </div>
  );
}

function ProfileButton({ user }) {
  const initial = user.name.charAt(0).toUpperCase();

  return (
    <button
      type="button"
      aria-label="Abrir menú de cuenta"
      className="flex w-full items-center gap-3 rounded-xl p-2 transition hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
    >
      <div
        aria-hidden="true"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 font-bold"
      >
        {initial}
      </div>

      <div className="min-w-0 flex-1 text-left">
        <p className="truncate text-sm font-semibold">{user.name}</p>
        <p className="truncate text-xs text-gray-400">{user.email}</p>
      </div>

      <ChevronDown
        size={18}
        className="shrink-0 text-gray-400"
        aria-hidden="true"
      />
    </button>
  );
}

// ---------- componente principal ----------

export default function Sidebar({ whatsappUrl }) {
  const [isOpen, setIsOpen] = useState(false);
  const asideRef = useRef(null);

  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen((prev) => !prev);

  // UX: bloquear scroll + cerrar con Escape solo cuando está abierto en móvil.
  useLockBodyScroll(isOpen);
  useEscape(close, isOpen);

  // Al abrir en móvil, mover el foco al primer link para accesibilidad.
  useEffect(() => {
    if (!isOpen) return;
    const firstLink = asideRef.current?.querySelector("a, button");
    firstLink?.focus();
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={isOpen}
        aria-controls="app-sidebar"
        className="fixed left-4 top-3 z-[60] flex h-10 w-10 items-center justify-center rounded-xl bg-[#151F38] text-white shadow-lg transition hover:bg-[#1d2a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
      >
        {isOpen ? (
          <X size={22} aria-hidden="true" />
        ) : (
          <Menu size={22} aria-hidden="true" />
        )}
      </button>

      <div
        onClick={close}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      <aside
        id="app-sidebar"
        ref={asideRef}
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-64 flex-col
          bg-[#151F38] text-white
          transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <BrandHeader />
        <NavList onNavigate={close} />
        <HelpCard whatsappUrl={whatsappUrl} />

        <div className="border-t border-white/10 p-4">
          <ProfileButton user={currentUser} />
        </div>
      </aside>
    </>
  );
}
