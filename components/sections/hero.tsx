import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/constants";

interface HeroProps {
  variant?: "dark" | "light";
  title: string;
  subtitle: string;
  showTrustBar?: boolean;
}

function CheckIcon() {
  return (
    <svg
      className="w-4 h-4 text-emerald-400 flex-shrink-0"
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
  subtitle,
  showTrustBar = false,
}: HeroProps) {
  if (variant === "light") {
    return (
      <section className="bg-slate-50 border-b border-slate-100 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-600 leading-tight mb-5">
            {title}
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
    <section className="relative min-h-[88vh] bg-navy-900 flex items-center overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-navy-700/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-navy-800/60 blur-2xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-navy-700/10 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 text-sm font-medium">
              Consulta gratuita · Sin anticipo
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {title}
          </h1>

          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              as={Link}
              href={WHATSAPP_URL}
              size="lg"
              className="bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/25 border-0 font-bold"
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
                  <span className="text-slate-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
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
