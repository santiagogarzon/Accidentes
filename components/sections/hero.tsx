import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/constants";
import { LogoMark } from "@/components/brand/logo";

interface HeroProps {
  variant?: "dark" | "light";
  title: string;
  /** Part of the title to paint orange, as on the brand board. */
  highlight?: string;
  subtitle: string;
  showTrustBar?: boolean;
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
      {/* Decorative background: soft light, shield watermark and the orange road */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-navy-400/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-navy-900/60 blur-3xl" />
        <LogoMark
          tone="dark"
          className="hidden lg:block absolute right-[4%] top-1/2 -translate-y-1/2 h-[440px] w-auto opacity-[0.12]"
        />
        <svg
          className="absolute -bottom-2 right-0 w-[70%] max-w-[760px] h-auto"
          viewBox="0 0 760 220"
          fill="none"
          preserveAspectRatio="xMaxYMax meet"
        >
          <path d="M120 220 C 360 200 560 120 760 10" stroke="#F26B21" strokeWidth="14" />
          <path d="M250 220 C 450 205 610 140 760 70" stroke="#F26B21" strokeWidth="6" strokeDasharray="34 22" opacity="0.85" />
          <path d="M380 220 C 540 212 660 170 760 130" stroke="#F26B21" strokeWidth="14" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            <span className="text-brand-400 text-sm font-medium">
              Consulta gratuita · Sin anticipo
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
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
