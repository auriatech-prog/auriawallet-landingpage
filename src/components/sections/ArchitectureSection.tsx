export function ArchitectureSection() {
  const stackItems = ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'];

  return (
    <section
      id="arquitectura"
      className="py-20 lg:py-28 bg-emeraldDeep text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emeraldCard border border-limeAuria/30 text-limeAuria font-bold text-xs uppercase tracking-wider mb-3">
            Implementación y seguridad
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
            Transparencia sobre esta versión
          </h2>
          <p className="text-base text-emerald-100/80">
            Esta entrega es una demostración frontend. No debe utilizarse para almacenar dinero,
            iniciar sesión ni ejecutar operaciones financieras.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-emeraldCard border border-white/10 rounded-3xl p-7">
            <div className="w-11 h-11 rounded-2xl bg-limeAuria/15 text-limeAuria flex items-center justify-center font-mono font-bold text-lg mb-5">
              UI
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Solo interfaz</h3>
            <p className="text-sm text-emerald-100/75 leading-relaxed">
              Las pantallas, saldos de muestra y comprobantes se manejan localmente en el navegador.
              Se reinician al recargar y no representan transacciones reales.
            </p>
          </div>

          <div className="bg-emeraldCard border border-white/10 rounded-3xl p-7">
            <div className="w-11 h-11 rounded-2xl bg-limeAuria/15 text-limeAuria flex items-center justify-center font-mono font-bold text-lg mb-5">
              FX
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Fuentes de cotización</h3>
            <p className="text-sm text-emerald-100/75 leading-relaxed">
              Se consultan servicios públicos de tipos de cambio de referencia. Los datos pueden
              retrasarse o no estar disponibles y no constituyen una oferta financiera.
            </p>
          </div>

          <div className="bg-emeraldCard border border-white/10 rounded-3xl p-7">
            <div className="w-11 h-11 rounded-2xl bg-limeAuria/15 text-limeAuria flex items-center justify-center font-mono font-bold text-lg mb-5">
              !
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Sin manejo de credenciales</h3>
            <p className="text-sm text-emerald-100/75 leading-relaxed">
              Esta página no implementa autenticación ni backend. No ingreses contraseñas, datos
              personales o financieros. Para acceder, usa el enlace al sitio oficial.
            </p>
          </div>
        </div>

        <div className="bg-emeraldCard/60 border border-white/10 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-200/70">
            Tecnologías de esta interfaz:
          </span>
          <div className="flex flex-wrap gap-2">
            {stackItems.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-xl bg-emeraldDeep border border-white/10 text-xs font-semibold text-white"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
