import type { FormEvent } from 'react';
import { AuriaLogo } from './AuriaLogo';

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function SignupModal({ isOpen, onClose, onSuccess }: SignupModalProps) {
  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onClose();
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 transition-opacity">
      <div className="bg-emeraldCard border border-limeAuria/25 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-white">
        <button
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <AuriaLogo size="md" />
          <span className="font-display font-bold text-xl tracking-tight">AuriaWallet</span>
        </div>

        <h3 className="text-2xl font-bold mb-2">Creá tu cuenta multimoneda</h3>
        <p className="text-sm text-emerald-100/80 mb-6">
          Activación inmediata con billeteras en ARS, USD y EUR listas para operar sin fronteras.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-emerald-200 mb-1.5">
              Nombre completo
            </label>
            <input
              type="text"
              required
              placeholder="Ej. Lucía Fernández"
              className="w-full px-4 py-3 rounded-xl bg-emeraldDeep border border-white/15 text-white placeholder-emerald-400/40 focus:outline-none focus:border-limeAuria text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-emerald-200 mb-1.5">
              Correo electrónico
            </label>
            <input
              type="email"
              required
              placeholder="lucia@freelance.io"
              className="w-full px-4 py-3 rounded-xl bg-emeraldDeep border border-white/15 text-white placeholder-emerald-400/40 focus:outline-none focus:border-limeAuria text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-emerald-200 mb-1.5">
              Perfil profesional
            </label>
            <select className="w-full px-4 py-3 rounded-xl bg-emeraldDeep border border-white/15 text-white focus:outline-none focus:border-limeAuria text-sm">
              <option>Freelancer / Contratista Internacional</option>
              <option>Trabajador Remoto en relación de dependencia</option>
              <option>Agencia / Estudio Digital</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-limeAuria hover:bg-limeHover text-emeraldDeep font-bold text-sm transition shadow-lime-glow"
          >
            Abrir billetera gratis
          </button>
        </form>

        <p className="text-[11px] text-emerald-300/60 text-center mt-4">
          Protegido con autenticación JWT y cifrado de grado bancario.
        </p>
      </div>
    </div>
  );
}