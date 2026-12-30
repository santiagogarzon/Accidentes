import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/constants";

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function NoChargeIcon() {
  return (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  );
}

function NoAdvanceIcon() {
  return (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  );
}

function ResultIcon() {
  return (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

const features: FeatureItem[] = [
  {
    icon: <NoChargeIcon />,
    title: "Consulta gratuita",
    description:
      "La primera conversación no tiene costo. Contanos lo que pasó y recibís orientación clara.",
  },
  {
    icon: <NoAdvanceIcon />,
    title: "Sin anticipo",
    description:
      "No hay honorarios por adelantado. No desembolsás nada para empezar el análisis de tu caso.",
  },
  {
    icon: <ResultIcon />,
    title: "Solo cobramos si ganás",
    description:
      "El honorario es un porcentaje del monto que efectivamente percibís. Sin resultado, sin cobro.",
  },
];

interface FeeModelProps {
  id?: string;
}

export function FeeModel({ id }: FeeModelProps) {
  return (
    <section id={id} className="py-20 bg-navy-600 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <Image src="/media/fondo-rutas.jpg" alt="" fill sizes="100vw" className="object-cover object-bottom opacity-35" />
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-navy-500/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-navy-700/40 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Cómo cobramos
          </h2>
          <p className="text-lg text-navy-200 max-w-2xl mx-auto">
            Nuestro modelo de trabajo está diseñado para que puedas analizar tu
            situación sin asumir ningún riesgo económico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-7 text-center hover:bg-white/15 transition-colors"
            >
              <div className="w-14 h-14 rounded-xl bg-brand-500/20 text-brand-300 flex items-center justify-center mx-auto mb-4">
                {feature.icon}
              </div>
              <h3 className="font-bold text-white text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-navy-200 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Detail box */}
        <div className="bg-white/10 border border-white/10 rounded-2xl p-6 md:p-8 max-w-3xl mx-auto text-center mb-10">
          <p className="text-white text-base md:text-lg leading-relaxed">
            Si el reclamo avanza favorablemente,{" "}
            <strong>el honorario es un porcentaje acordado del monto que la aseguradora paga</strong>.
            La idea es que podás analizar tu caso con claridad y decidir con información, sin cargar con un costo inicial.
          </p>
        </div>

        <div className="text-center">
          <Link
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-navy-600 font-bold px-8 py-4 rounded-xl text-base hover:bg-slate-100 transition-colors shadow-lg shadow-navy-900/30"
          >
            Consultá sin cargo →
          </Link>
        </div>
      </div>
    </section>
  );
}
