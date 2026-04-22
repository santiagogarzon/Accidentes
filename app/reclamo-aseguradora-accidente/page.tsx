import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";
import { reclamoFaqs } from "@/data/faqs";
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

export const metadata: Metadata = buildMetadata(pagesData.reclamoAseguradora);

const breadcrumbs = [
  { name: "Inicio", url: SITE_URL },
  {
    name: "Reclamo a aseguradora por accidente",
    url: `${SITE_URL}/reclamo-aseguradora-accidente`,
  },
];

export default function ReclamoAseguradoraPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(reclamoFaqs)),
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
              Reclamo a aseguradora por accidente
            </li>
          </ol>
        </div>
      </nav>

      <Hero
        variant="light"
        title="Cómo hacer el reclamo a la aseguradora después de un accidente de tránsito"
        subtitle="Una guía clara sobre qué hacer, qué documentación reunir y qué derechos tenés como damnificado."
      />

      <ContentBlock
        title="Qué hacer desde el primer momento"
        subtitle="El período posterior a un accidente es crítico. Cada decisión que tomás puede afectar tu reclamo."
        background="white"
      >
        <h3 className="text-xl font-bold text-navy-700 mt-2 mb-3">
          Inmediatamente después del accidente
        </h3>
        <p>
          Si el accidente fue grave, lo primero es llamar al 107 (emergencias
          médicas) y al 101 (policía). El acta policial es uno de los documentos
          más importantes para el reclamo: registra el lugar, los vehículos
          involucrados, los conductores y las condiciones. Si es posible, tomá
          fotos de la escena, los daños y las matrículas antes de que se mueva
          algún vehículo.
        </p>

        <ContentHighlight>
          No admitas culpa en el momento del accidente, aunque creas que te
          equivocaste. La determinación de responsabilidad es un análisis legal
          complejo que puede diferir del primer impulso emocional.
        </ContentHighlight>

        <h3 className="text-xl font-bold text-navy-700 mt-6 mb-3">
          La denuncia a la aseguradora: cómo y cuándo
        </h3>
        <p>
          Una vez que tenés los datos del otro conductor y su seguro, lo
          siguiente es hacer la denuncia del siniestro ante esa aseguradora. La
          mayoría de las compañías tienen líneas de atención al siniestro que
          funcionan las 24 horas. Sin embargo, hacer la denuncia telefónica no
          alcanza: siempre complementala con una nota escrita, enviada por mail o
          carta documento, conservando el acuse de recibo.
        </p>
        <p>
          A partir de ese momento, la aseguradora tiene plazos legales para
          pronunciarse. Si no lo hace en tiempo, eso genera consecuencias
          legales a tu favor.
        </p>

        <h3 className="text-xl font-bold text-navy-700 mt-6 mb-3">
          Los plazos legales que hay que conocer
        </h3>
        <p>
          El plazo de prescripción para reclamar daños por accidente de tránsito
          en Argentina es de <strong>3 años desde el hecho</strong>. Eso no
          significa que conviene esperar tres años: la evidencia se deteriora, los
          testigos olvidan detalles y las negociaciones son más difíciles con el
          tiempo. Cuanto antes empieces el proceso, mejor posicionado vas a estar.
        </p>

        <ContentCallout title="¿Qué plazo tiene la aseguradora para responder?">
          Según la normativa de seguros argentina, la compañía debe expedirse
          sobre el siniestro dentro de un plazo razonable. Si no lo hace, se
          habilita la vía judicial y la demora puede generar intereses moratorios
          sobre el monto final del reclamo.
        </ContentCallout>

        <h3 className="text-xl font-bold text-navy-700 mt-6 mb-3">
          Errores frecuentes que conviene evitar
        </h3>
        <p>
          El error más común es aceptar la primera oferta sin evaluarla. Las
          aseguradoras suelen hacer ofertas rápidas para cerrar el expediente
          antes de que el damnificado entienda cuánto le corresponde. Otro error
          frecuente es no documentar las lesiones: incluso dolores musculares que
          parecen menores deben quedar registrados en historia clínica, porque
          pueden tener consecuencias a largo plazo.
        </p>
        <p>
          También es un error no reclamar el lucro cesante. Si el accidente te
          impidió trabajar, esos días o semanas tienen un valor económico
          reclamable. Muchas personas no lo incluyen porque no saben que pueden.
        </p>

        <h3 className="text-xl font-bold text-navy-700 mt-6 mb-3">
          Reclamo extrajudicial vs. juicio
        </h3>
        <p>
          No todos los casos necesitan ir a juicio. La mayoría se resuelven por
          negociación directa con la aseguradora, si está bien conducida. Sin
          embargo, cuando la oferta es claramente insuficiente o la aseguradora se
          niega a negociar, el juicio se vuelve la herramienta más efectiva.
        </p>
        <p>
          Un abogado especialista puede ayudarte a evaluar cuándo conviene cada
          camino y cuáles son los riesgos y beneficios de cada uno. La decisión
          siempre es tuya, pero la información para tomarla tiene que ser
          completa.
        </p>
      </ContentBlock>

      {/* Interlinking */}
      <section className="py-12 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">
            También puede interesarte
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/aseguradora-no-paga-accidente"
              className="group bg-white rounded-2xl border border-slate-100 p-5 hover:border-navy-200 hover:shadow-elevated transition-all"
            >
              <p className="font-semibold text-navy-700 group-hover:text-navy-600 mb-1 text-sm">
                La aseguradora no paga →
              </p>
              <p className="text-slate-500 text-xs leading-relaxed">
                Qué hacer cuando la aseguradora se niega a pagar o no responde.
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
        faqs={reclamoFaqs}
        title="Dudas sobre el reclamo a la aseguradora"
        background="white"
      />

      <CTASection
        title="¿Necesitás asesoramiento sobre tu reclamo?"
        subtitle="La consulta es gratuita. Contanos tu caso y te orientamos sin compromiso."
        ctaText="Consultar por WhatsApp"
      />
    </>
  );
}
