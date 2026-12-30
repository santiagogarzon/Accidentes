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
            Un proceso claro, sin burocracia y orientado a que vos podás tomar
            decisiones informadas.
          </p>
        </div>

        {/* One list for every screen: vertical on mobile, four columns on desktop */}
        <ol className="relative grid grid-cols-1 md:grid-cols-4 gap-0">
          {/* Connector line (desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-navy-100 z-0"
          />

          {steps.map((step, index) => (
            <li
              key={index}
              className="relative flex gap-5 md:flex-col md:items-center md:text-center md:gap-0 md:px-4"
            >
              <div className="flex flex-col items-center md:block">
                <div className="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-navy-600 text-white font-bold text-sm md:text-lg flex items-center justify-center flex-shrink-0 md:mb-5 shadow-lg shadow-navy-600/25">
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div aria-hidden="true" className="md:hidden w-px flex-1 bg-navy-100 my-3" />
                )}
              </div>
              <div className="pb-8 pt-1 md:pb-0 md:pt-0">
                <h3 className="font-semibold text-navy-700 mb-2 text-base leading-snug">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
