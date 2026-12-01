import { useState } from 'react';
import type { CurrencyCode, DailyChanges, ExchangeRates } from '../../types/wallet';
import { formatARSDecimals } from '../../utils/formatters';
import { CurrencyFlag } from '../ui/CurrencyFlag';

interface HeroMarketSectionProps {
  rates: ExchangeRates;
  dailyChanges: DailyChanges;
  providerStatus: string;
  lastUpdated: string;
  flashState: Record<CurrencyCode, 'up' | 'down' | null>;
  onSelectCurrency: (currency: CurrencyCode) => void;
}

export function HeroMarketSection({
  rates,
  dailyChanges,
  providerStatus,
  lastUpdated,
  flashState,
  onSelectCurrency,
}: HeroMarketSectionProps) {
  const [baseCurrency, setBaseCurrency] = useState<CurrencyCode>('ARS');
  const spread = 0.003;

  const formatPct = (pct: number) =>
    `${pct >= 0 ? '▲ +' : '▼ '}${pct.toLocaleString('es-AR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}%`;

  return (
    <section
      id="presentacion"
      className="relative pt-10 pb-20 lg:pt-16 lg:pb-24 overflow-hidden bg-emeraldDeep border-b border-white/10"
    >
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-limeAuria/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-[480px] h-[480px] bg-emeraldLight/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* COLUMNA IZQUIERDA: PRESENTACIÓN */}
          <div className="lg:col-span-6 text-left pt-1">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emeraldCard border border-limeAuria/30 text-limeAuria text-xs font-bold tracking-wider uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-limeAuria animate-pulse" />
              BILLETERA MULTIMONEDA · ARS / USD / EUR
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[58px] leading-[1.06] tracking-tight text-white mb-6">
              Tu dinero,
              <br />
              <span className="text-limeAuria">sin fronteras.</span>
            </h1>

            <p className="text-base sm:text-lg text-emerald-100/85 leading-relaxed mb-7">
              <strong className="text-white font-semibold">Auria Wallet</strong> es una billetera digital
              multimoneda diseñada para{' '}
              <strong className="text-white font-semibold">
                freelancers, trabajadores remotos y usuarios globales
              </strong>{' '}
              que necesitan gestionar, comprar, vender y convertir pesos argentinos (
              <strong className="text-limeAuria">ARS</strong>), dólares estadounidenses (
              <strong className="text-limeAuria">USD</strong>) y euros (
              <strong className="text-limeAuria">EUR</strong>) desde un solo lugar, con precisión grado fintech (
              <code className="text-xs bg-white/10 px-1.5 py-0.5 rounded text-limeAuria">BigInt</code>) y sin
              comisiones ocultas.
            </p>

            <div className="space-y-3.5 mb-8">
              <div className="flex items-start gap-3.5 bg-emeraldCard/60 border border-white/10 rounded-2xl p-3.5">
                <div className="w-9 h-9 rounded-xl bg-limeAuria/15 text-limeAuria flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">Saldos consolidados al instante</h3>
                  <p className="text-xs text-emerald-200/75 mt-0.5">
                    Visibilidad unificada de tu patrimonio y billeteras independientes en ARS, USD y EUR.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 bg-emeraldCard/60 border border-white/10 rounded-2xl p-3.5">
                <div className="w-9 h-9 rounded-xl bg-limeAuria/15 text-limeAuria flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">Conversión cruzada en tiempo real</h3>
                  <p className="text-xs text-emerald-200/75 mt-0.5">
                    Intercambiá divisas directamente con cotizaciones de mercado actualizadas al segundo.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 bg-emeraldCard/60 border border-white/10 rounded-2xl p-3.5">
                <div className="w-9 h-9 rounded-xl bg-limeAuria/15 text-limeAuria flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">Comprobantes verificables</h3>
                  <p className="text-xs text-emerald-200/75 mt-0.5">
                    Tickets digitales inmediatos con exportación en PDF y envío automático por email.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3.5">
              <a
                href="#simulador"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-limeAuria hover:bg-limeHover text-emeraldDeep font-bold text-sm sm:text-base transition shadow-lime-glow flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Probar simulador</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#arquitectura"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-sm sm:text-base transition flex items-center justify-center gap-2"
              >
                <span>Ver arquitectura técnica</span>
              </a>
            </div>
          </div>

          {/* COLUMNA DERECHA: TERMINAL DE COTIZACIONES EN VIVO */}
          <div id="mercado-fx" className="lg:col-span-6">
            <div className="bg-[#041D15] border border-limeAuria/25 rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-limeAuria opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-limeAuria" />
                  </span>
                  <span className="font-display font-extrabold text-xs tracking-wider uppercase text-limeAuria">
                    MERCADO EN VIVO · FX SPOT
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emeraldCard border border-white/10 text-[11px] font-mono text-emerald-200">
                  {providerStatus}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-200/70">Cotizar en:</span>
                  <div className="inline-flex rounded-xl bg-emeraldCard p-0.5 border border-white/10">
                    {(['ARS', 'USD', 'EUR'] as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        onClick={() => setBaseCurrency(code)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] transition ${
                          baseCurrency === code
                            ? 'font-bold bg-limeAuria text-emeraldDeep'
                            : 'font-semibold text-emerald-100 hover:text-white'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="font-mono text-[11px] text-emerald-200/75">
                  Tick en vivo: <span className="text-limeAuria font-bold">{lastUpdated}</span>
                </div>
              </div>

              <div className="space-y-3.5">
                {/* CARD USD */}
                <div
                  className={`bg-emeraldCard/90 hover:bg-emeraldCard border border-white/10 hover:border-limeAuria/50 rounded-2xl p-4 transition-all ${
                    flashState.USD === 'up' ? 'flash-up' : flashState.USD === 'down' ? 'flash-down' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-3">
                      <CurrencyFlag currency="USD" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display font-extrabold text-base text-white">USD</span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/30 text-emerald-200">
                            {baseCurrency === 'ARS'
                              ? 'USD / ARS'
                              : baseCurrency === 'EUR'
                              ? 'USD / EUR'
                              : 'USD / BASE'}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-200/70">Dólar Estadounidense</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-full font-mono text-xs font-bold ${
                          dailyChanges.USD >= 0
                            ? 'bg-limeAuria/15 text-limeAuria'
                            : 'bg-rose-500/15 text-rose-300'
                        }`}
                      >
                        {formatPct(dailyChanges.USD)}
                      </span>
                      <button
                        onClick={() => onSelectCurrency('USD')}
                        className="px-3 py-1.5 rounded-xl bg-limeAuria hover:bg-limeHover text-emeraldDeep font-bold text-xs transition active:scale-95"
                      >
                        Operar USD
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-12 gap-2 items-center pt-2.5 border-t border-white/10">
                    <div className="col-span-5">
                      <span className="block text-[10px] uppercase tracking-wider text-emerald-200/60">
                        Mercado Spot
                      </span>
                      <span className="font-display font-extrabold text-lg sm:text-xl text-white">
                        {baseCurrency === 'ARS' ? (
                          <>
                            {formatARSDecimals(rates.USD_ARS)} <span className="text-xs text-limeAuria">ARS</span>
                          </>
                        ) : baseCurrency === 'EUR' ? (
                          <>
                            € {rates.USD_EUR.toLocaleString('es-AR', { minimumFractionDigits: 4 })}{' '}
                            <span className="text-xs text-limeAuria">EUR</span>
                          </>
                        ) : (
                          <>
                            US$ 1,0000 <span className="text-xs text-limeAuria">BASE</span>
                          </>
                        )}
                      </span>
                    </div>
                    <div className="col-span-4 text-xs">
                      <div className="flex justify-between">
                        <span className="text-emerald-200/60">Compra:</span>
                        <span className="font-mono font-bold text-white">
                          {baseCurrency === 'ARS'
                            ? formatARSDecimals(rates.USD_ARS * (1 - spread))
                            : baseCurrency === 'EUR'
                            ? `€ ${(rates.USD_EUR * (1 - spread)).toFixed(4)}`
                            : `€ ${rates.USD_EUR.toFixed(4)}`}
                        </span>
                      </div>
                      <div className="flex justify-between mt-0.5">
                        <span className="text-emerald-200/60">Venta:</span>
                        <span className="font-mono font-bold text-limeAuria">
                          {baseCurrency === 'ARS'
                            ? formatARSDecimals(rates.USD_ARS * (1 + spread))
                            : baseCurrency === 'EUR'
                            ? `€ ${(rates.USD_EUR * (1 + spread)).toFixed(4)}`
                            : formatARSDecimals(rates.USD_ARS)}
                        </span>
                      </div>
                    </div>
                    <div className="col-span-3 flex justify-end">
                      <svg className="w-20 h-9" viewBox="0 0 80 36" fill="none">
                        <polyline
                          points="2,28 16,24 30,26 44,16 60,18 76,6"
                          stroke="#D5FB72"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="76" cy="6" r="2.5" fill="#D5FB72" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* CARD EUR */}
                <div
                  className={`bg-emeraldCard/90 hover:bg-emeraldCard border border-white/10 hover:border-limeAuria/50 rounded-2xl p-4 transition-all ${
                    flashState.EUR === 'up' ? 'flash-up' : flashState.EUR === 'down' ? 'flash-down' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-3">
                      <CurrencyFlag currency="EUR" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display font-extrabold text-base text-white">EUR</span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/30 text-emerald-200">
                            {baseCurrency === 'ARS'
                              ? 'EUR / ARS'
                              : baseCurrency === 'USD'
                              ? 'EUR / USD'
                              : 'EUR / BASE'}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-200/70">Euro Zona Euro</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-full font-mono text-xs font-bold ${
                          dailyChanges.EUR >= 0
                            ? 'bg-limeAuria/15 text-limeAuria'
                            : 'bg-rose-500/15 text-rose-300'
                        }`}
                      >
                        {formatPct(dailyChanges.EUR)}
                      </span>
                      <button
                        onClick={() => onSelectCurrency('EUR')}
                        className="px-3 py-1.5 rounded-xl bg-limeAuria hover:bg-limeHover text-emeraldDeep font-bold text-xs transition active:scale-95"
                      >
                        Operar EUR
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-12 gap-2 items-center pt-2.5 border-t border-white/10">
                    <div className="col-span-5">
                      <span className="block text-[10px] uppercase tracking-wider text-emerald-200/60">
                        Mercado Spot
                      </span>
                      <span className="font-display font-extrabold text-lg sm:text-xl text-white">
                        {baseCurrency === 'ARS' ? (
                          <>
                            {formatARSDecimals(rates.EUR_ARS)} <span className="text-xs text-limeAuria">ARS</span>
                          </>
                        ) : baseCurrency === 'USD' ? (
                          <>
                            US$ {rates.EUR_USD.toLocaleString('es-AR', { minimumFractionDigits: 4 })}{' '}
                            <span className="text-xs text-limeAuria">USD</span>
                          </>
                        ) : (
                          <>
                            € 1,0000 <span className="text-xs text-limeAuria">BASE</span>
                          </>
                        )}
                      </span>
                    </div>
                    <div className="col-span-4 text-xs">
                      <div className="flex justify-between">
                        <span className="text-emerald-200/60">Compra:</span>
                        <span className="font-mono font-bold text-white">
                          {baseCurrency === 'ARS'
                            ? formatARSDecimals(rates.EUR_ARS * (1 - spread))
                            : baseCurrency === 'USD'
                            ? `US$ ${(rates.EUR_USD * (1 - spread)).toFixed(4)}`
                            : `US$ ${rates.EUR_USD.toFixed(4)}`}
                        </span>
                      </div>
                      <div className="flex justify-between mt-0.5">
                        <span className="text-emerald-200/60">Venta:</span>
                        <span className="font-mono font-bold text-limeAuria">
                          {baseCurrency === 'ARS'
                            ? formatARSDecimals(rates.EUR_ARS * (1 + spread))
                            : baseCurrency === 'USD'
                            ? `US$ ${(rates.EUR_USD * (1 + spread)).toFixed(4)}`
                            : formatARSDecimals(rates.EUR_ARS)}
                        </span>
                      </div>
                    </div>
                    <div className="col-span-3 flex justify-end">
                      <svg className="w-20 h-9" viewBox="0 0 80 36" fill="none">
                        <polyline
                          points="2,30 18,22 32,24 48,14 62,12 76,5"
                          stroke="#D5FB72"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="76" cy="5" r="2.5" fill="#D5FB72" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* CARD ARS */}
                <div
                  className={`bg-emeraldCard/90 hover:bg-emeraldCard border border-white/10 hover:border-limeAuria/50 rounded-2xl p-4 transition-all ${
                    flashState.ARS === 'up' ? 'flash-up' : flashState.ARS === 'down' ? 'flash-down' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-3">
                      <CurrencyFlag currency="ARS" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display font-extrabold text-base text-white">ARS</span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/30 text-emerald-200">
                            {baseCurrency === 'EUR' ? 'ARS / EUR' : 'ARS / USD'}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-200/70">Peso Argentino</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-full font-mono text-xs font-bold ${
                          dailyChanges.ARS >= 0
                            ? 'bg-limeAuria/15 text-limeAuria'
                            : 'bg-rose-500/15 text-rose-300'
                        }`}
                      >
                        {formatPct(dailyChanges.ARS)}
                      </span>
                      <button
                        onClick={() => onSelectCurrency('ARS')}
                        className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-limeAuria text-white hover:text-emeraldDeep font-bold text-xs transition active:scale-95"
                      >
                        Operar ARS
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-12 gap-2 items-center pt-2.5 border-t border-white/10">
                    <div className="col-span-5">
                      <span className="block text-[10px] uppercase tracking-wider text-emerald-200/60">
                        Mercado Spot
                      </span>
                      <span className="font-display font-extrabold text-lg sm:text-xl text-white">
                        {baseCurrency === 'EUR' ? (
                          <>
                            € {rates.ARS_EUR.toLocaleString('es-AR', { minimumFractionDigits: 5, maximumFractionDigits: 5 })}{' '}
                            <span className="text-xs text-emerald-200">EUR</span>
                          </>
                        ) : (
                          <>
                            US$ {rates.ARS_USD.toLocaleString('es-AR', { minimumFractionDigits: 5, maximumFractionDigits: 5 })}{' '}
                            <span className="text-xs text-emerald-200">USD</span>
                          </>
                        )}
                      </span>
                    </div>
                    <div className="col-span-4 text-xs">
                      <div className="flex justify-between">
                        <span className="text-emerald-200/60">Compra:</span>
                        <span className="font-mono font-bold text-white">
                          US$ {rates.ARS_USD.toLocaleString('es-AR', { minimumFractionDigits: 5, maximumFractionDigits: 5 })}
                        </span>
                      </div>
                      <div className="flex justify-between mt-0.5">
                        <span className="text-emerald-200/60">Venta:</span>
                        <span className="font-mono font-bold text-limeAuria">
                          € {rates.ARS_EUR.toLocaleString('es-AR', { minimumFractionDigits: 5, maximumFractionDigits: 5 })}
                        </span>
                      </div>
                    </div>
                    <div className="col-span-3 flex justify-end">
                      <svg className="w-20 h-9" viewBox="0 0 80 36" fill="none">
                        <polyline
                          points="2,7 16,11 32,10 46,19 60,22 76,29"
                          stroke="#FB7185"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="76" cy="29" r="2.5" fill="#FB7185" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-emerald-200/65">
                <span>Spread institucional 0.30% • Caché TTL</span>
                <span className="text-limeAuria font-semibold">Sincronizado con el simulador ↓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}