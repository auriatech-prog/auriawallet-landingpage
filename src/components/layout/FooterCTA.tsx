import { AuriaLogo } from '../ui/AuriaLogo';
import { AURIA_LOGIN_URL } from '../../constants';

export function FooterCTA() {
  return (
    <section className="py-16 lg:py-24 bg-emeraldDeep border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-limeAuria rounded-3xl p-8 sm:p-12 lg:p-16 text-emeraldDeep flex flex-col lg:flex-row items-center justify-between gap-8 shadow-lime-glow">
          <div className="max-w-2xl text-center lg:text-left">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
              Accedé al portal oficial de Auria Wallet
            </h2>
            <p className="text-base sm:text-lg text-emeraldDeep/80 font-medium">
              Este sitio es una presentación demostrativa. Para iniciar sesión o consultar la
              disponibilidad del servicio, continúa en el portal oficial.
            </p>
          </div>
          <div className="shrink-0 w-full sm:w-auto">
            <a
              href={AURIA_LOGIN_URL}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emeraldDeep hover:bg-emeraldCard text-white font-bold text-base transition shadow-xl flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Crear cuenta gratis</span>
              <span>→</span>
            </a>
          </div>
        </div>

        <footer className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-emerald-200/60">
          <div className="flex items-center gap-2.5">
            <AuriaLogo size="md" />
            <span className="font-display font-bold text-white text-lg">AuriaWallet</span>
          </div>
          <p className="text-xs text-center sm:text-left">
            © 2026 Auria Wallet. Tu dinero, sin fronteras. Billetera digital multimoneda (ARS • USD •
            EUR).
          </p>
          <div className="flex items-center gap-5 text-xs">
            <a href="#app-interactiva" className="hover:text-limeAuria transition">
              Prototipo
            </a>
            <a href="#simulador" className="hover:text-limeAuria transition">
              Cotizaciones
            </a>
            <a href="#arquitectura" className="hover:text-limeAuria transition">
              Seguridad
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}