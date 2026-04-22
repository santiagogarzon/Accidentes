import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/constants";

interface ProblemItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ClockIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function MoneyIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v2m0 4h.01" />
    </svg>
  );
}

function QuestionIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function CarIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  );
}

function MedicalIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

const problems: ProblemItem[] = [
  {
    icon: <ClockIcon />,
    title: "La aseguradora no responde",
    description:
      "Pasaron semanas o meses y no hay novedades. El trámite parece estancado sin explicación.",
  },
  {
    icon: <MoneyIcon />,
    title: "Te ofrecieron una suma muy baja",
    description:
      "Recibiste una oferta que no cubre el daño real. No sabés si es lo que corresponde o si podés pedir más.",
  },
  {
    icon: <ShieldIcon />,
    title: "Te dijeron que no tenés cobertura",
    description:
      "La aseguradora rechazó el reclamo alegando alguna exclusión. No sabés si ese rechazo es válido.",
  },
  {
    icon: <QuestionIcon />,
    title: "No sabés si aceptar la oferta",
    description:
      "Recibiste una propuesta pero no tenés claro si es razonable o si conviene cerrar el reclamo ahora.",
  },
  {
    icon: <CarIcon />,
    title: "El trámite se alarga sin resolverse",
    description:
      "El expediente avanza muy despacio, hay demoras constantes y no ves una salida clara.",
  },
  {
    icon: <MedicalIcon />,
    title: "Sufriste lesiones y no te reconocen los gastos",
    description:
      "Tuviste daños físicos, gastos médicos o tiempo sin trabajar y la aseguradora no los tiene en cuenta.",
  },
];

interface ProblemCardsProps {
  title?: string;
  subtitle?: string;
}

export function ProblemCards({
  title = "¿Te encontrás en alguna de estas situaciones?",
  subtitle = "Si te está pasando algo de esto, vale la pena revisar tu caso antes de cerrar el reclamo.",
}: ProblemCardsProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-600 mb-4">
            {title}
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl border border-slate-100 p-6 shadow-card hover:shadow-elevated hover:border-navy-100 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="w-11 h-11 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center mb-4 group-hover:bg-navy-600 group-hover:text-white transition-colors duration-300">
                {problem.icon}
              </div>
              <h3 className="font-semibold text-navy-700 mb-2 text-base">
                {problem.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-navy-600 hover:text-navy-700 font-semibold text-sm underline underline-offset-4 decoration-navy-200 hover:decoration-navy-600 transition-all"
          >
            Revisá tu caso gratis →
          </Link>
        </div>
      </div>
    </section>
  );
}
