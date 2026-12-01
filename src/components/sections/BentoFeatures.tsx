import type { ExchangeRates } from '../../types/wallet';

interface BentoFeaturesProps {
  rates: ExchangeRates;
}

export function BentoFeatures({ rates }: BentoFeaturesProps) {
  return (
    <section
      id="beneficios"
      className="py-20 lg:py-28 bg-white text-emeraldDeep border-t border-emeraldDeep/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-limeAuria text-emeraldDeep font-bold text-xs uppercase tracking-wider mb-3">
            Recorrido de demostración
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
            Una vista previa de la experiencia
          </h2>
          <p className="text-base text-emeraldDeep/70">
            Explora las pantallas y los cálculos de referencia de este prototipo frontend.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Bento 1 */}
          <div className="md:col-span-7 bg-creamSurface rounded-3xl p-8 border border-emeraldDeep/10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emeraldDeep text-limeAuria flex items-center justify-center font-bold text-xl mb-6">
                ◈
              </div>
              <h3 className="font-display font-bold text-2xl mb-3">
                Saldos de ejemplo en tres monedas
              </h3>
              <p className="text-sm sm:text-base text-emeraldDeep/75 leading-relaxed mb-6">
                Los saldos que aparecen aquí son datos ilustrativos guardados solo en el estado de
                la página. No representan cuentas ni fondos reales.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 bg-white p-4 rounded-2xl border border-emeraldDeep/5">
              <div>
                <p className="text-xs text-gray-500">🇦🇷 ARS</p>
                <p className="font-display font-bold text-sm sm:text-base mt-0.5">$1.420.000</p>
              </div>
              <div className="border-x border-gray-100 px-3">
                <p className="text-xs text-gray-500">🇺🇸 USD</p>
                <p className="font-display font-bold text-sm sm:text-base mt-0.5">US$ 350,00</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">🇪🇺 EUR</p>
                <p className="font-display font-bold text-sm sm:text-base mt-0.5">€ 120,00</p>
              </div>
            </div>
          </div>

          {/* Bento 2 */}
          <div className="md:col-span-5 bg-emeraldDeep text-white rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-limeAuria/15 blur-2xl" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-limeAuria text-emeraldDeep flex items-center justify-center font-bold text-xl mb-6">
                ⇄
              </div>
              <h3 className="font-display font-bold text-2xl mb-3">Conversión cruzada directa</h3>
              <p className="text-sm sm:text-base text-emerald-100/80 leading-relaxed">
                Compara conversiones aproximadas entre monedas usando tipos de cambio públicos.
                Este cálculo no es una cotización de compra o venta.
              </p>
            </div>
            <div className="mt-6 bg-emeraldCard border border-white/10 rounded-2xl p-4 flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-200">USD → EUR · Referencia</span>
              <span className="px-3 py-1 rounded-full bg-limeAuria text-emeraldDeep font-bold text-xs">
                1 USD ={' '}
                {rates.USD_EUR.toLocaleString('es-AR', {
                  minimumFractionDigits: 4,
                  maximumFractionDigits: 4,
                })}{' '}
                EUR
              </span>
            </div>
          </div>

          {/* Bento 3 */}
          <div className="md:col-span-5 bg-creamSurface rounded-3xl p-8 border border-emeraldDeep/10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emeraldDeep text-limeAuria flex items-center justify-center font-bold text-xl mb-6">
                ✓
              </div>
              <h3 className="font-display font-bold text-2xl mb-3">
                Actividad filtrable y comprobantes
              </h3>
              <p className="text-sm sm:text-base text-emeraldDeep/75 leading-relaxed">
                Revisa una lista de operaciones precargadas y comprobantes ficticios. No se genera
                PDF ni se envían correos.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1.5 rounded-xl bg-emeraldDeep text-white text-xs font-bold">
                Todas
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white text-emeraldDeep text-xs font-semibold border border-black/10">
                Compras
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white text-emeraldDeep text-xs font-semibold border border-black/10">
                Ventas
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white text-emeraldDeep text-xs font-semibold border border-black/10">
                Conversiones
              </span>
            </div>
          </div>

          {/* Bento 4 */}
          <div className="md:col-span-7 bg-limeAuria rounded-3xl p-8 text-emeraldDeep flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emeraldDeep text-limeAuria text-xs font-bold mb-5">
                <span>ℹ</span> Alcance del prototipo
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl mb-3">
                Sin backend ni servicios financieros
              </h3>
              <p className="text-sm sm:text-base text-emeraldDeep/85 leading-relaxed max-w-xl">
                Esta versión es una landing page con interacciones locales. No incluye inicio de
                sesión, base de datos, procesamiento de pagos, asesoría financiera ni certificaciones
                de seguridad bancaria.
              </p>
            </div>
            <div className="mt-6 bg-white/85 backdrop-blur rounded-2xl p-4 border border-emeraldDeep/10 flex items-start gap-3">
              <span className="w-8 h-8 rounded-xl bg-emeraldDeep text-limeAuria flex items-center justify-center font-bold shrink-0 text-sm">
                !
              </span>
              <p className="text-xs sm:text-sm text-emeraldDeep font-medium">
                No ingreses contraseñas, información personal ni datos financieros en esta demo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}