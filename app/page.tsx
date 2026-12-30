import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { mainFaqs } from "@/data/faqs";
import { pagesData } from "@/data/pages";
import { Hero } from "@/components/sections/hero";
import { ProblemCards } from "@/components/sections/problem-cards";
import { ProcessSteps } from "@/components/sections/process-steps";
import { FeeModel } from "@/components/sections/fee-model";
import { CaseTypes } from "@/components/sections/case-types";
import { Documentation } from "@/components/sections/documentation";
import { About } from "@/components/sections/about";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";
import { VideoStory } from "@/components/sections/video-story";
import { ContentBlock, ContentHighlight } from "@/components/sections/content-block";

export const metadata: Metadata = buildMetadata(pagesData.home);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(mainFaqs)) }}
      />

      <Hero
        variant="dark"
        title="¿La aseguradora no te paga lo que corresponde por tu accidente?"
        highlight="lo que corresponde"
        subtitle="Revisamos tu caso sin costo para vos. Si hay un reclamo viable, te orientamos con claridad y te ayudamos a avanzar sin que pagues por adelantado."
        showTrustBar={true}
        showVideo
      />

      <ProblemCards
        title="Situaciones comunes después de un accidente"
        subtitle="Si te está pasando algo de esto, vale la pena revisar tu caso antes de cerrar el reclamo."
      />

      <VideoStory />

      <ProcessSteps id="como-funciona" />

      <FeeModel id="honorarios" />

      <CaseTypes />

      <Documentation />

      <About />

      <ContentBlock
        title="Qué tener en cuenta antes de cerrar un reclamo con la aseguradora"
        subtitle="Algunas personas aceptan la primera propuesta sin saber si es razonable. Esto es lo que conviene revisar."
        background="slate"
        id="que-revisar"
      >
        <p>
          Cuando una aseguradora hace una oferta después de un accidente de tránsito, es natural querer resolver la situación rápido. El trámite genera incertidumbre, el tiempo pasa y la propuesta parece una salida. Pero muchas veces esa oferta está muy por debajo del valor real del daño.
        </p>
        <ContentHighlight>
          Las aseguradoras tienen equipos legales cuyo trabajo es minimizar lo que pagan. Eso no significa que actúen de mala fe, sino que están haciendo su trabajo. El tuyo —o el de quien te representa— es conocer cuánto corresponde antes de firmar cualquier acuerdo.
        </ContentHighlight>
        <p>
          El valor de un reclamo por accidente de tránsito no depende solo del daño al vehículo. Si hubo lesiones, también se puede reclamar: gastos médicos, incapacidad temporal o permanente, daño moral, lucro cesante. Cada uno de estos rubros tiene parámetros judiciales establecidos que la aseguradora no siempre refleja en su oferta.
        </p>
        <p>
          Además, el tiempo juega a favor del que espera: si la aseguradora demora sin justificación, esa mora puede generar intereses significativos sobre el monto final. Resignarse antes de tiempo puede costar mucho más de lo que parece.
        </p>
        <p>
          Revisar el caso con un abogado especialista antes de aceptar no implica necesariamente ir a juicio. Muchas veces alcanza con una negociación bien llevada para conseguir una indemnización mucho más justa. Y si la consulta es gratuita, la pregunta es: ¿por qué no revisarlo?
        </p>
      </ContentBlock>

      <FAQSection
        faqs={mainFaqs}
        title="Preguntas frecuentes sobre reclamos a aseguradoras"
        id="faq"
      />

      <CTASection
        title="Antes de aceptar una oferta, revisá tu caso"
        subtitle="Escribinos por WhatsApp y te orientamos con claridad. La consulta es gratuita y sin compromiso."
        ctaText="Hablar por WhatsApp ahora"
      />
    </>
  );
}
