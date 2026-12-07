import {
  Landmark,
  Wallet,
  Smartphone,
  PiggyBank,
  Building2,
} from "lucide-react";

export const ACCOUNT_TYPES = {
  bank: { label: "Cuenta bancaria", defaultIcon: "landmark" },
  wallet: { label: "Billetera virtual", defaultIcon: "wallet" },
};

export const ACCOUNT_ICONS = {
  landmark: { Icon: Landmark, label: "Banco" },
  "building-2": { Icon: Building2, label: "Entidad" },
  "piggy-bank": { Icon: PiggyBank, label: "Ahorro" },
  wallet: { Icon: Wallet, label: "Billetera" },
  smartphone: { Icon: Smartphone, label: "Celular" },
};

// Clases escritas completas para que Tailwind las detecte.
export const ACCOUNT_COLORS = {
  emerald: { soft: "bg-emerald-50 text-emerald-600", swatch: "bg-emerald-500" },
  sky: { soft: "bg-sky-50 text-sky-600", swatch: "bg-sky-500" },
  indigo: { soft: "bg-indigo-50 text-indigo-600", swatch: "bg-indigo-500" },
  violet: { soft: "bg-violet-50 text-violet-600", swatch: "bg-violet-500" },
  pink: { soft: "bg-pink-50 text-pink-600", swatch: "bg-pink-500" },
  orange: { soft: "bg-orange-50 text-orange-600", swatch: "bg-orange-500" },
  amber: { soft: "bg-amber-50 text-amber-600", swatch: "bg-amber-500" },
  slate: { soft: "bg-slate-100 text-slate-600", swatch: "bg-slate-500" },
};

export const formatCurrency = (value) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);

// "2026-11-22" -> "22 nov 2026" (se arma con partes para evitar desfases de zona horaria)
export const formatDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const slugify = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Agrupa las transacciones por cuenta (según linkName), de la más nueva a la más vieja.
export const groupTransactionsByAccount = (transactions) =>
  [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .reduce((acc, t) => {
      (acc[t.account] ||= []).push(t);
      return acc;
    }, {});
