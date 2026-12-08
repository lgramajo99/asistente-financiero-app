import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({ titulo, onClose, children }) {
  useEffect(() => {
    const alTocarTecla = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", alTocarTecla);
    return () => window.removeEventListener("keydown", alTocarTecla);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        className="w-full max-w-md rounded-t-2xl bg-white p-6 shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">{titulo}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
