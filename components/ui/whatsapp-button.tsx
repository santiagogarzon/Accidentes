import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/constants";

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className="w-6 h-6 fill-white flex-shrink-0"
      aria-hidden="true"
    >
      <path d="M16 0C7.164 0 0 7.163 0 16c0 2.822.736 5.474 2.027 7.779L0 32l8.489-2.001A15.934 15.934 0 0 0 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0Zm8.293 22.293c-.344.965-2.006 1.838-2.73 1.948-.696.105-1.574.15-2.537-.16-.585-.188-1.337-.44-2.295-.862-4.04-1.745-6.678-5.81-6.882-6.08-.203-.27-1.655-2.2-1.655-4.2 0-1.998 1.046-2.981 1.418-3.387.37-.406.81-.508 1.08-.508.27 0 .54.003.779.014.25.012.583-.095.913.696.344.82 1.167 2.82 1.269 3.026.102.204.17.443.034.712-.135.27-.203.44-.405.676-.203.237-.426.53-.609.713-.203.202-.413.421-.177.825.236.405 1.046 1.724 2.244 2.793 1.541 1.373 2.839 1.797 3.244 2 .405.202.643.169.879-.102.237-.27 1.013-1.182 1.283-1.587.27-.405.54-.338.912-.203.373.135 2.366 1.115 2.77 1.318.405.203.676.305.777.473.102.168.102.982-.242 1.947Z" />
    </svg>
  );
}

export function WhatsAppButton() {
  return (
    <Link
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultá tu caso por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm pl-4 pr-5 py-3 rounded-full shadow-[0_4px_20px_rgb(16_185_129/0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_28px_rgb(16_185_129/0.5)]"
    >
      <WhatsAppIcon />
      <span className="hidden sm:inline">Consulta gratuita</span>
      <span className="absolute -top-1 -right-1 w-3 h-3">
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white" />
      </span>
    </Link>
  );
}
