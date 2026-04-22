function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

const cases = [
  "Accidentes entre vehículos particulares",
  "Atropellos a peatones o ciclistas",
  "Accidentes de motociclistas",
  "Siniestros como pasajero (Uber, remis, taxi, colectivo)",
  "Choques en ruta o autopista",
  "Accidentes con vehículos del Estado",
  "Fallecimiento de familiar en accidente de tránsito",
  "Incapacidades permanentes post-accidente",
  "Reclamos por daños materiales al vehículo",
  "Lesiones con secuelas que afectan la actividad laboral",
  "Falta de respuesta o demoras de la aseguradora",
  "Ofertas insuficientes que no cubren el daño real",
];

export function CaseTypes() {
  const half = Math.ceil(cases.length / 2);
  const col1 = cases.slice(0, half);
  const col2 = cases.slice(half);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-600 mb-4">
              Casos que analizamos
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-8">
              Si tuviste un accidente de tránsito en Argentina y la aseguradora
              no respondió como debería, probablemente podés reclamar. Estos son
              algunos de los escenarios que trabajamos:
            </p>
            <ul className="space-y-3">
              {col1.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-slate-700 text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pt-16">
            <ul className="space-y-3 mb-8">
              {col2.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-slate-700 text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <div className="bg-navy-50 border border-navy-100 rounded-2xl p-6">
              <p className="text-navy-700 text-sm leading-relaxed font-medium">
                ¿Tu caso no está en esta lista? Escribinos igual. La consulta
                es gratuita y en muchos casos la situación tiene solución aunque
                parezca complicada.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
