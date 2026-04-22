import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, breadcrumbSchema, personSchema } from "@/lib/schema";
import { cordobaFaqs } from "@/data/faqs";
import { pagesData } from "@/data/pages";
import { SITE_URL, LAWYER } from "@/lib/constants";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { ProcessSteps } from "@/components/sections/process-steps";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";
import {
  ContentBlock,
  ContentHighlight,
  ContentCallout,
} from "@/components/sections/content-block";

export const metadata: Metadata = buildMetadata(pagesData.cordoba);

const breadcrumbs = [
  { name: "Inicio", url: SITE_URL },
  {
    name: "Abogado accidente de tránsito Córdoba",
    url: `${SITE_URL}/abogado-accidente-transito-cordoba`,
  },
];

export default function CordobaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(cordobaFaqs)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema(breadcrumbs)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema()),
        }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="bg-slate-50 border-b border-slate-100"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-xs text-slate-500">
            <li>
              <Link href="/" className="hover:text-navy-600 transition-colors">
                Inicio
              </Link>
            </li>
            <li>/</li>
            <li className="text-slate-700 font-medium">
              Abogado accidente de tránsito en Córdoba
            </li>
          </ol>
        </div>
      </nav>

      <Hero
        variant="dark"
        title="Abogado para accidentes de tránsito en Córdoba: atención directa y sin anticipo"
        subtitle="Si tuviste un accidente en Córdoba y la aseguradora no responde como debería, revisamos tu caso sin costo. Solo cobramos si ganás."
        showTrustBar={true}
      />

      <About />

      <ProcessSteps />

      <ContentBlock
        title="El sistema judicial de Córdoba y tus derechos"
        subtitle="Lo que conviene saber sobre cómo funcionan los reclamos por accidentes en la provincia."
        background="slate"
      >
        <h3 className="text-xl font-bold text-navy-700 mt-2 mb-3">
          Juzgados competentes para accidentes de tránsito en Córdoba
        </h3>
        <p>
          Los reclamos por daños y perjuicios derivados de accidentes de
          tránsito en la ciudad de Córdoba tramitan ante los{" "}
          <strong>Juzgados Civiles y Comerciales de Primera Instancia</strong>.
          La competencia territorial la determina el lugar donde ocurrió el
          accidente o el domicilio del demandado, según la opción que elija el
          damnificado.
        </p>
        <p>
          Para accidentes ocurridos fuera de la capital provincial, la
          competencia corresponde a los tribunales del departamento judicial más
          cercano. Un abogado local puede determinar rápidamente cuál es el
          tribunal correspondiente a tu caso.
        </p>

        <ContentHighlight>
          Tener un abogado radicado en Córdoba no es solo una ventaja operativa:
          conocer a los peritos, los criterios de cada juez y la jurisprudencia
          local puede marcar una diferencia real en el resultado del reclamo.
        </ContentHighlight>

        <h3 className="text-xl font-bold text-navy-700 mt-6 mb-3">
          Tiempos estimados de los procesos en Córdoba
        </h3>
        <p>
          Los reclamos extrajudiciales bien conducidos en Córdoba suelen
          resolverse en un plazo de <strong>3 a 6 meses</strong>. Cuando el caso
          va a juicio, el tiempo promedio en los Juzgados Civiles oscila entre{" "}
          <strong>18 meses y 3 años</strong>, dependiendo de la complejidad del
          caso, la carga del juzgado y si hay pericias médicas involucradas.
        </p>
        <p>
          Durante todo ese tiempo, vos seguís con tu vida. El proceso judicial
          no exige tu presencia permanente: hay instancias puntuales (declaración
          en sede judicial, eventualmente) pero la mayor parte del trabajo lo
          hace el abogado.
        </p>

        <h3 className="text-xl font-bold text-navy-700 mt-6 mb-3">
          Valores de referencia de indemnización en Córdoba
        </h3>
        <p>
          Los Tribunales de Córdoba aplican los parámetros del Código Civil y
          Comercial, en particular el artículo 1746, que establece la fórmula
          para calcular la indemnización por incapacidad sobreviniente. El
          resultado depende de varios factores: la edad del damnificado, sus
          ingresos, el porcentaje de incapacidad determinado por peritos médicos
          y la expectativa de vida.
        </p>
        <p>
          Además de la incapacidad física, la jurisprudencia local reconoce de
          forma sistemática: daño moral, daño psicológico, gastos médicos y
          farmacológicos, gastos de traslado, y lucro cesante. Los montos
          varían significativamente según el caso, pero la diferencia entre una
          oferta temprana de la aseguradora y lo que fija la justicia
          habitualmente es muy grande.
        </p>

        <ContentCallout title="¿Qué es la incapacidad laborativa y cómo se calcula?">
          La incapacidad laborativa es la disminución permanente de la capacidad
          de trabajo causada por el accidente. Se expresa en porcentaje y la
          determina un perito médico. A ese porcentaje se le aplica la fórmula
          del art. 1746 del CCyC, que considera la edad, el salario y la
          expectativa de vida. El resultado es el monto de la indemnización
          patrimonial, al que se suman los demás rubros reclamables.
        </ContentCallout>

        <h3 className="text-xl font-bold text-navy-700 mt-6 mb-3">
          Por qué un abogado local en Córdoba marca la diferencia
        </h3>
        <p>
          El proceso judicial no es igual en todas las jurisdicciones. En
          Córdoba, hay particularidades de procedimiento, criterios de peritos
          frecuentemente designados, y tendencias de los tribunales que solo
          conoce quien trabaja ahí habitualmente. Un abogado de Córdoba no tiene
          que aprender esas particularidades con tu caso: ya las conoce.
        </p>
        <p>
          Además, la tramitación presencial —cuando corresponde— es más ágil
          cuando el abogado está en la misma ciudad. La comunicación directa,
          sin intermediarios, también hace que el proceso sea más claro y
          controlado para el cliente.
        </p>
      </ContentBlock>

      {/* Stats / trust section */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                value: "Consulta gratuita",
                label: "La primera orientación no tiene costo",
              },
              {
                value: "Sin anticipo",
                label: "No desembolsás nada para empezar",
              },
              {
                value: "Solo si ganás",
                label: "Honorarios sobre el resultado obtenido",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="text-center bg-slate-50 rounded-2xl border border-slate-100 p-7"
              >
                <p className="text-xl font-bold text-navy-600 mb-2">
                  {item.value}
                </p>
                <p className="text-slate-500 text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interlinking */}
      <section className="py-12 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">
            Información relacionada
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/reclamo-aseguradora-accidente"
              className="group bg-white rounded-2xl border border-slate-100 p-5 hover:border-navy-200 hover:shadow-elevated transition-all"
            >
              <p className="font-semibold text-navy-700 group-hover:text-navy-600 mb-1 text-sm">
                Cómo hacer el reclamo →
              </p>
              <p className="text-slate-500 text-xs leading-relaxed">
                Guía sobre el proceso de reclamo a la aseguradora.
              </p>
            </Link>
            <Link
              href="/aseguradora-no-paga-accidente"
              className="group bg-white rounded-2xl border border-slate-100 p-5 hover:border-navy-200 hover:shadow-elevated transition-all"
            >
              <p className="font-semibold text-navy-700 group-hover:text-navy-600 mb-1 text-sm">
                La aseguradora no paga →
              </p>
              <p className="text-slate-500 text-xs leading-relaxed">
                Tus derechos cuando la aseguradora no responde o rechaza el reclamo.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={cordobaFaqs}
        title="Preguntas sobre accidentes de tránsito en Córdoba"
        background="white"
      />

      <CTASection
        title="Reclamo en Córdoba: atención directa con el abogado"
        subtitle={`Hablás directamente con ${LAWYER.name}. Sin intermediarios. Sin adelantar dinero. Consultá hoy.`}
        ctaText="Hablar por WhatsApp"
      />
    </>
  );
}
