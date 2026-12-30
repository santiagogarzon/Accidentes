import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/constants";
import Image from "next/image";
import { LoopVideo } from "@/components/media/loop-video";

interface HeroProps {
  variant?: "dark" | "light";
  title: string;
  /** Part of the title to paint orange, as on the brand board. */
  highlight?: string;
  subtitle: string;
  showTrustBar?: boolean;
  /** Show the illustrative video next to the headline (desktop and mobile). */
  showVideo?: boolean;
}

function CheckIcon() {
  return (
    <svg
      className="w-4 h-4 text-brand-400 flex-shrink-0"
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

export function Hero({
  variant = "dark",
  title,
  highlight,
  subtitle,
  showTrustBar = false,
  showVideo = false,
}: HeroProps) {
  const heading = renderTitle(title, highlight);
  if (variant === "light") {
    return (
      <section className="relative bg-sand-50 border-b-4 border-brand-500 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-600 leading-tight mb-5">
            {heading}
          </h1>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button as={Link} href={WHATSAPP_URL} size="lg" variant="primary">
              <WhatsAppMiniIcon />
              Consultar por WhatsApp
            </Button>
            <Button as={Link} href="/" size="lg" variant="secondary">
              Ver inicio
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[88vh] bg-navy-600 flex items-center overflow-hidden">
      {/* Background: navy with the orange roads from the brand */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Image
          src="/media/fondo-rutas.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_70%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-600/95 via-navy-600/80 to-navy-600/30" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy-600/80 to-transparent" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 w-full">
        <div className={showVideo ? "grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center" : ""}>
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            <span className="text-brand-400 text-sm font-medium">
              Consulta gratuita · Sin anticipo
            </span>
          </div>

          <h1 className={`text-4xl md:text-5xl ${showVideo ? "lg:text-[3.25rem]" : "lg:text-6xl"} font-extrabold tracking-tight text-white leading-[1.1] mb-6`}>
            {heading}
          </h1>

          <p className="text-lg md:text-xl text-navy-100 leading-relaxed mb-10 max-w-2xl">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              as={Link}
              href={WHATSAPP_URL}
              size="lg"
              className="bg-brand-500 hover:bg-brand-600 text-white shadow-lg shadow-brand-500/25 border-0 font-bold"
            >
              <WhatsAppMiniIcon />
              Consultar por WhatsApp
            </Button>
            <Button
              as="a"
              href="#como-funciona"
              size="lg"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm"
            >
              Ver cómo funciona
            </Button>
          </div>

          {showTrustBar && (
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {[
                "Consulta sin cargo",
                "No pagás por adelantado",
                "Honorarios a resultado",
                "Córdoba, Argentina",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckIcon />
                  <span className="text-navy-100 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        {showVideo && (
          <figure className="w-full max-w-md mx-auto lg:max-w-none">
            <div className="rounded-3xl bg-white/10 p-2 ring-1 ring-white/15 backdrop-blur-sm shadow-2xl shadow-navy-900/50">
              <LoopVideo
                src="/media/mensaje-aseguradora.mp4"
                poster="/media/mensaje-aseguradora-poster.jpg"
                label="Recreación: un hombre lee en el celular la oferta de la aseguradora al lado de su auto chocado"
                note="Recreación ilustrativa"
                className="aspect-video rounded-2xl"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-navy-100">
              &ldquo;La aseguradora me ofrece la mitad.&rdquo; Antes de aceptar, revisá tu caso.
            </figcaption>
          </figure>
        )}
        </div>
      </div>
    </section>
  );
}

function renderTitle(title: string, highlight?: string) {
  if (!highlight) return title;
  const at = title.lastIndexOf(highlight);
  if (at === -1) return title;
  return (
    <>
      {title.slice(0, at)}
      <span className="text-brand-500">{highlight}</span>
      {title.slice(at + highlight.length)}
    </>
  );
}

function WhatsAppMiniIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="w-5 h-5 fill-current flex-shrink-0"
      aria-hidden="true"
    >
      <path d="M16 0C7.164 0 0 7.163 0 16c0 2.822.736 5.474 2.027 7.779L0 32l8.489-2.001A15.934 15.934 0 0 0 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0Zm8.293 22.293c-.344.965-2.006 1.838-2.73 1.948-.696.105-1.574.15-2.537-.16-.585-.188-1.337-.44-2.295-.862-4.04-1.745-6.678-5.81-6.882-6.08-.203-.27-1.655-2.2-1.655-4.2 0-1.998 1.046-2.981 1.418-3.387.37-.406.81-.508 1.08-.508.27 0 .54.003.779.014.25.012.583-.095.913.696.344.82 1.167 2.82 1.269 3.026.102.204.17.443.034.712-.135.27-.203.44-.405.676-.203.237-.426.53-.609.713-.203.202-.413.421-.177.825.236.405 1.046 1.724 2.244 2.793 1.541 1.373 2.839 1.797 3.244 2 .405.202.643.169.879-.102.237-.27 1.013-1.182 1.283-1.587.27-.405.54-.338.912-.203.373.135 2.366 1.115 2.77 1.318.405.203.676.305.777.473.102.168.102.982-.242 1.947Z" />
    </svg>
  );
}
