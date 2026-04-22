import Link from "next/link";
import { WHATSAPP_URL, LAWYER } from "@/lib/constants";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
}

export function CTASection({
  title = "Antes de aceptar una oferta, revisá tu caso",
  subtitle = "Escribinos por WhatsApp y te orientamos con claridad. La consulta es gratuita y sin compromiso.",
  ctaText = "Hablar por WhatsApp ahora",
}: CTASectionProps) {
  return (
    <section className="py-20 bg-navy-900 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-navy-700/30 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 hover:scale-105 shadow-lg shadow-emerald-500/25"
          >
            <WhatsAppIcon />
            {ctaText}
          </Link>
          <a
            href={`mailto:${LAWYER.email}`}
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl text-base transition-colors"
          >
            Enviar un email
          </a>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {[
            "Consulta sin cargo",
            "Sin anticipo",
            "Honorarios sobre resultado",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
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
              <span className="text-slate-400 text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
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
