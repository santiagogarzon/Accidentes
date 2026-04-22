import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";
import { noPagaFaqs } from "@/data/faqs";
import { pagesData } from "@/data/pages";
import { SITE_URL } from "@/lib/constants";
import { Hero } from "@/components/sections/hero";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";
import {
  ContentBlock,
  ContentHighlight,
  ContentCallout,
} from "@/components/sections/content-block";

export const metadata: Metadata = buildMetadata(pagesData.noPaga);

const breadcrumbs = [
  { name: "Inicio", url: SITE_URL },
  {
    name: "La aseguradora no paga por el accidente",
    url: `${SITE_URL}/aseguradora-no-paga-accidente`,
  },
];

export default function NoPagaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(noPagaFaqs)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema(breadcrumbs)),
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
              La aseguradora no paga por el accidente
            </li>
          </ol>
        </div>
      </nav>

      <Hero
        variant="light"
        title="La aseguradora no paga: cómo ejercer tus derechos legalmente"
        subtitle="Si la aseguradora rechazó tu reclamo, no responde o dilata el trámite sin justificación, tenés opciones. Estas son."
      />

      {/* Situaciones de dolor */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-600 mb-10 text-center">
            Situaciones en las que la aseguradora puede estar incumpliendo
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "No responde los mensajes ni las llamadas",
                desc: "Pasaron semanas y no hay novedades del expediente.",
              },
              {
                title: "Dice que el siniestro 'no está cubierto'",
                desc: "Sin fundamentar claramente por qué ni mostrarte la póliza completa.",
              },
              {
                title: "Ofrece un monto muy bajo sin explicación",
                desc: "La propuesta no cubre ni los daños materiales reales.",
              },
              {
                title: "Pide más documentación indefinidamente",
                desc: "Cada vez que mandás algo, piden algo nuevo. El trámite no avanza.",
              },
              {
                title: "Dice que el otro conductor no tenía cobertura",
                desc: "Y no te explica cuáles son tus opciones para igual reclamar.",
              },
              {
                title: "Reconoce el siniestro pero no fija fecha de pago",
                desc: "Aceptaron el reclamo pero el dinero nunca llega.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-slate-50 rounded-2xl border border-slate-100 p-5"
              >
                <div className="w-2 h-2 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                <div>
                  <p className="font-semibold text-navy-700 text-sm mb-1">
                    {item.title}
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContentBlock
        title="Por qué las aseguradoras no pagan y cómo responder"
        subtitle="Entender la lógica detrás del rechazo o la demora es el primer paso para saber cómo responder."
        background="slate"
      >
        <h3 className="text-xl font-bold text-navy-700 mt-2 mb-3">
          Razones comunes de rechazo (y cuándo no son válidas)
        </h3>
        <p>
          Las aseguradoras rechazan reclamos alegando exclusiones de cobertura,
          falta de documentación, conductores no habilitados, o que el vehículo
          no estaba técnicamente en condiciones. Algunas de estas razones son
          legítimas. Otras, no. El problema es que la mayoría de las personas no
          tienen cómo distinguirlas.
        </p>
        <p>
          Un rechazo siempre debe estar fundado en una cláusula específica de la
          póliza. Si la aseguradora no puede mostrarte exactamente qué cláusula
          justifica la exclusión, el rechazo puede ser impugnable.
        </p>

        <ContentHighlight>
          Pedí siempre el rechazo por escrito. Una negativa verbal o por teléfono
          no tiene valor legal. El documento escrito es lo que necesitás para
          impugnarlo.
        </ContentHighlight>

        <h3 className="text-xl font-bold text-navy-700 mt-6 mb-3">
          La mora de la aseguradora: un derecho que pocos conocen
        </h3>
        <p>
          Cuando la aseguradora demora injustificadamente el pago de un siniestro
          que ya reconoció como válido, entra en mora. Esa mora genera intereses
          que se acumulan sobre el monto del reclamo. En Argentina, los intereses
          moratorios en materia de seguros pueden ser significativos.
        </p>
        <p>
          Esto significa que, a veces, dejar pasar el tiempo sin cerrar el
          reclamo puede ser conveniente si tenés un abogado que esté monitoreando
          la situación. Pero hay que saberlo y estar asesorado para que esa
          demora juegue a tu favor.
        </p>

        <ContentCallout title="¿Qué es el daño punitivo?">
          Cuando la conducta de la aseguradora fue especialmente reprochable
          —dilación deliberada, oferta irrisoria sin fundamento, rechazo
          malicioso— el juez puede imponer un daño punitivo adicional. Es una
          multa que va más allá del daño real, pensada para desincentivar estas
          prácticas. El Código Civil y Comercial la prevé expresamente para
          relaciones de consumo.
        </ContentCallout>

        <h3 className="text-xl font-bold text-navy-700 mt-6 mb-3">
          La acción directa contra la aseguradora
        </h3>
        <p>
          Una de las herramientas más poderosas del sistema argentino es la
          acción directa: podés demandar a la aseguradora del responsable
          directamente, sin necesidad de que el conductor culpable tenga bienes
          propios para responder. Esto es fundamental cuando el otro conductor
          no puede pagar por sí mismo.
        </p>
        <p>
          La aseguradora no puede escudarse en que el conductor fue el que
          causó el accidente: ella tomó la póliza y asumió la responsabilidad
          civil de sus actos.
        </p>

        <h3 className="text-xl font-bold text-navy-700 mt-6 mb-3">
          Cuándo ir a juicio y qué esperar
        </h3>
        <p>
          El juicio no siempre es la primera opción, pero a veces es la más
          eficiente. Cuando la aseguradora no negocia de buena fe, un proceso
          judicial bien conducido puede resolver el caso en plazos razonables
          y con resultados mucho mejores que la oferta inicial.
        </p>
        <p>
          Además, el solo inicio de una demanda suele provocar un cambio de
          actitud en la aseguradora: muchos casos que parecían cerrados se
          resuelven extrajudicialmente una vez que la compañía sabe que hay
          un abogado dispuesto a litigar.
        </p>
      </ContentBlock>

      {/* Interlinking */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">
            También puede interesarte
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
                Guía paso a paso para reclamar a la aseguradora correctamente.
              </p>
            </Link>
            <Link
              href="/abogado-accidente-transito-cordoba"
              className="group bg-white rounded-2xl border border-slate-100 p-5 hover:border-navy-200 hover:shadow-elevated transition-all"
            >
              <p className="font-semibold text-navy-700 group-hover:text-navy-600 mb-1 text-sm">
                Abogado en Córdoba →
              </p>
              <p className="text-slate-500 text-xs leading-relaxed">
                Atención personalizada en Córdoba para reclamos a aseguradoras.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={noPagaFaqs}
        title="¿Qué hacés cuando la aseguradora no paga?"
        background="slate"
      />

      <CTASection
        title="Si la aseguradora no responde, no aceptes el silencio"
        subtitle="Hay herramientas legales para obligarla a pronunciarse. Consultanos y te explicamos cuáles aplican a tu caso."
        ctaText="Consultar por WhatsApp"
      />
    </>
  );
}
