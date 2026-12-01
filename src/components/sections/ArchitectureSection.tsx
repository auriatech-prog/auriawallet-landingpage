export function ArchitectureSection() {
  const stackItems = [
    { label: 'React + Vite + TypeScript', highlight: false },
    { label: 'Node.js + Express', highlight: false },
    { label: 'PostgreSQL', highlight: false },
    { label: 'JWT Auth', highlight: false },
    { label: 'AWS SES', highlight: false },
    { label: 'Gemini AI', highlight: true },
  ];

  return (
    <section
      id="arquitectura"
      className="py-20 lg:py-28 bg-emeraldDeep text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emeraldCard border border-limeAuria/30 text-limeAuria font-bold text-xs uppercase tracking-wider mb-3">
            Ingeniería & Seguridad Bancaria
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
            Cimientos técnicos invisibles pero indestructibles
          </h2>
          <p className="text-base text-emerald-100/80">
            Detrás de una interfaz simple y veloz opera una arquitectura backend resiliente
            diseñada bajo estándares fintech estrictos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-emeraldCard border border-white/10 rounded-3xl p-7 hover:border-limeAuria/40 transition">
            <div className="w-11 h-11 rounded-2xl bg-limeAuria/15 text-limeAuria flex items-center justify-center font-mono font-bold text-lg mb-5">
              0.00
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Precisión Grado Fintech</h3>
            <p className="text-sm text-emerald-100/75 leading-relaxed">
              Aritmética financiera basada en{' '}
              <code className="text-limeAuria bg-black/30 px-1.5 py-0.5 rounded">BigInt</code> y
              strings decimales. Eliminamos por completo los errores de redondeo de punto flotante
              nativos de JavaScript.
            </p>
          </div>

          <div className="bg-emeraldCard border border-white/10 rounded-3xl p-7 hover:border-limeAuria/40 transition">
            <div className="w-11 h-11 rounded-2xl bg-limeAuria/15 text-limeAuria flex items-center justify-center font-mono font-bold text-lg mb-5">
              ⇄
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Resiliencia Funcional</h3>
            <p className="text-sm text-emerald-100/75 leading-relaxed">
              Proveedor principal <strong>ExchangeRate-API</strong> con conmutación por error
              (fallback automático) hacia <strong>Frankfurter</strong> y caché en memoria con
              control de expiración TTL.
            </p>
          </div>

          <div className="bg-emeraldCard border border-white/10 rounded-3xl p-7 hover:border-limeAuria/40 transition">
            <div className="w-11 h-11 rounded-2xl bg-limeAuria/15 text-limeAuria flex items-center justify-center font-mono font-bold text-lg mb-5">
              ACID
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Atomicidad e Idempotencia</h3>
            <p className="text-sm text-emerald-100/75 leading-relaxed">
              Transacciones SQL estrictas (
              <code className="text-limeAuria bg-black/30 px-1.5 py-0.5 rounded">
                BEGIN / COMMIT / ROLLBACK
              </code>
              ) y cabeceras{' '}
              <code className="text-limeAuria bg-black/30 px-1.5 py-0.5 rounded">
                Idempotency-Key
              </code>{' '}
              para garantizar cero cobros duplicados.
            </p>
          </div>
        </div>

        <div className="bg-emeraldCard/60 border border-white/10 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-200/70">
            Stack Tecnológico:
          </span>
          <div className="flex flex-wrap gap-2">
            {stackItems.map((item) => (
              <span
                key={item.label}
                className={`px-3 py-1.5 rounded-xl bg-emeraldDeep border text-xs font-semibold ${
                  item.highlight
                    ? 'border-limeAuria/30 text-limeAuria'
                    : 'border-white/10 text-white'
                }`}
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}