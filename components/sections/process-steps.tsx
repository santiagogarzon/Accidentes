interface Step {
  number: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Nos escribís y contás qué pasó",
    description:
      "Mandanos un mensaje por WhatsApp o completá el formulario. Sin turno previo. Sin papeles. Solo contanos los detalles del accidente.",
  },
  {
    number: "02",
    title: "Revisamos la documentación y analizamos el caso",
    description:
      "Miramos lo que tenés: fotos, datos del seguro, denuncia, la oferta que recibiste. Te explicamos qué opciones tenés y qué podés esperar.",
  },
  {
    number: "03",
    title: "Te orientamos con claridad sobre cómo avanzar",
    description:
      "Te decimos directamente si hay algo para reclamar, qué implicaría avanzar y cuánto tiempo estimamos. Sin vueltas.",
  },
  {
    number: "04",
    title: "Si corresponde, avanzamos con el reclamo",
    description:
      "Nos ocupamos de todo el proceso: negociación extrajudicial y, si hace falta, el juicio. Sin costo inicial para vos.",
  },
];

interface ProcessStepsProps {
  id?: string;
}

export function ProcessSteps({ id }: ProcessStepsProps) {
  return (
    <section id={id} className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-600 mb-4">
            Cómo trabajamos
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Un proceso claro, sin burocracia y orientado a que vos podas tomar
            decisiones informadas.
          </p>
        </div>

        {/* Desktop: horizontal stepper */}
        <div className="hidden md:grid md:grid-cols-4 gap-0 relative">
          {/* Connector line */}
          <div className="absolute top-8 left-[12.5%] right-[12.5%] h-px bg-navy-100 z-0" />

          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center px-4">
              <div className="relative z-10 w-16 h-16 rounded-2xl bg-navy-600 text-white font-bold text-lg flex items-center justify-center mb-5 shadow-lg shadow-navy-600/25">
                {step.number}
              </div>
              <h3 className="font-semibold text-navy-700 mb-2 text-base leading-snug">
                {step.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: vertical stepper */}
        <div className="md:hidden space-y-0">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-5">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-navy-600 text-white font-bold flex items-center justify-center flex-shrink-0 shadow-lg shadow-navy-600/25 text-sm">
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-px flex-1 bg-navy-100 my-3" />
                )}
              </div>
              <div className="pb-8 pt-1">
                <h3 className="font-semibold text-navy-700 mb-2 text-base leading-snug">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
