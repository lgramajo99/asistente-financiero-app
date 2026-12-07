import { useState } from "react";
import Modal from "./Modal";
import {
  ACCOUNT_COLORS,
  ACCOUNT_ICONS,
  ACCOUNT_TYPES,
} from "../../utils/accountUtils";

const inputCls =
  "w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500";

export default function AccountForm({ account, existingNames, onSave, onClose }) {
  const isEditing = Boolean(account);
  const [form, setForm] = useState({
    name: account?.name ?? "",
    type: account?.type ?? "bank",
    entity: account?.entity ?? "",
    icon: account?.icon ?? ACCOUNT_TYPES.bank.defaultIcon,
    color: account?.color ?? "indigo",
  });
  const [error, setError] = useState("");

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const changeType = (type) =>
    setForm((f) => ({
      ...f,
      type,
      // si todavía tiene el ícono por defecto del tipo anterior, lo actualizamos
      icon: f.icon === ACCOUNT_TYPES[f.type].defaultIcon ? ACCOUNT_TYPES[type].defaultIcon : f.icon,
    }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) return setError("Ponele un nombre a la cuenta.");
    if (existingNames.some((n) => n.toLowerCase() === name.toLowerCase()))
      return setError("Ya tenés una cuenta con ese nombre.");
    onSave({ ...form, name, entity: form.entity.trim() });
  };

  return (
    <Modal title={isEditing ? "Editar cuenta" : "Nueva cuenta"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label htmlFor="account-name" className="block text-sm font-medium text-slate-700 mb-1">
            Nombre
          </label>
          <input
            id="account-name"
            autoFocus
            value={form.name}
            onChange={(e) => {
              set("name", e.target.value);
              setError("");
            }}
            placeholder="Ej: Cuenta sueldo"
            className={inputCls}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "account-name-error" : undefined}
          />
          {error && (
            <p id="account-name-error" className="mt-1 text-sm text-red-600">
              {error}
            </p>
          )}
        </div>

        <fieldset>
          <legend className="block text-sm font-medium text-slate-700 mb-1">Tipo</legend>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(ACCOUNT_TYPES).map(([key, { label }]) => (
              <button
                key={key}
                type="button"
                onClick={() => changeType(key)}
                aria-pressed={form.type === key}
                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  form.type === key
                    ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                    : "border-slate-300 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="account-entity" className="block text-sm font-medium text-slate-700 mb-1">
            Entidad <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <input
            id="account-entity"
            value={form.entity}
            onChange={(e) => set("entity", e.target.value)}
            placeholder={form.type === "bank" ? "Ej: Banco Nación" : "Ej: Mercado Pago"}
            className={inputCls}
          />
        </div>

        <fieldset>
          <legend className="block text-sm font-medium text-slate-700 mb-1">Ícono</legend>
          <div className="flex flex-wrap gap-2">
            {Object.entries(ACCOUNT_ICONS).map(([key, { Icon, label }]) => (
              <button
                key={key}
                type="button"
                onClick={() => set("icon", key)}
                aria-pressed={form.icon === key}
                aria-label={label}
                title={label}
                className={`h-10 w-10 rounded-lg border flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  form.icon === key
                    ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                    : "border-slate-300 text-slate-500 hover:bg-slate-50"
                }`}
              >
                <Icon size={18} />
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="block text-sm font-medium text-slate-700 mb-1">Color</legend>
          <div className="flex flex-wrap gap-2">
            {Object.entries(ACCOUNT_COLORS).map(([key, { swatch }]) => (
              <button
                key={key}
                type="button"
                onClick={() => set("color", key)}
                aria-pressed={form.color === key}
                aria-label={key}
                className={`h-8 w-8 rounded-full ${swatch} focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 ${
                  form.color === key ? "ring-2 ring-offset-2 ring-slate-900" : ""
                }`}
              />
            ))}
          </div>
        </fieldset>

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500"
          >
            {isEditing ? "Guardar cambios" : "Crear cuenta"}
          </button>
        </div>
      </form>
    </Modal>
  );
}