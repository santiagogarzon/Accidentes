import Link from "next/link";
import { LAWYER, WHATSAPP_URL } from "@/lib/constants";
import { Logo } from "@/components/brand/logo";

const footerLinks = [
  { label: "Inicio", href: "/" },
  { label: "Reclamo a aseguradora", href: "/reclamo-aseguradora-accidente" },
  { label: "Aseguradora no paga", href: "/aseguradora-no-paga-accidente" },
  { label: "Abogado en Córdoba", href: "/abogado-accidente-transito-cordoba" },
];

export function Footer() {
  return (
    <footer className="bg-navy-600 text-slate-300 border-t-4 border-brand-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Logo tone="dark" className="mb-5" />
            <p className="text-slate-400 text-sm leading-relaxed">
              Especialista en reclamos por accidentes de tránsito en Córdoba.
              Honorarios solo si ganás.
            </p>
            <p className="text-slate-500 text-xs mt-4">{LAWYER.matricula}</p>
            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 transition-colors mt-4 text-sm font-medium"
            >
              <svg
                viewBox="0 0 32 32"
                className="w-4 h-4 fill-current flex-shrink-0"
                aria-hidden="true"
              >
                <path d="M16 0C7.164 0 0 7.163 0 16c0 2.822.736 5.474 2.027 7.779L0 32l8.489-2.001A15.934 15.934 0 0 0 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0Zm8.293 22.293c-.344.965-2.006 1.838-2.73 1.948-.696.105-1.574.15-2.537-.16-.585-.188-1.337-.44-2.295-.862-4.04-1.745-6.678-5.81-6.882-6.08-.203-.27-1.655-2.2-1.655-4.2 0-1.998 1.046-2.981 1.418-3.387.37-.406.81-.508 1.08-.508.27 0 .54.003.779.014.25.012.583-.095.913.696.344.82 1.167 2.82 1.269 3.026.102.204.17.443.034.712-.135.27-.203.44-.405.676-.203.237-.426.53-.609.713-.203.202-.413.421-.177.825.236.405 1.046 1.724 2.244 2.793 1.541 1.373 2.839 1.797 3.244 2 .405.202.643.169.879-.102.237-.27 1.013-1.182 1.283-1.587.27-.405.54-.338.912-.203.373.135 2.366 1.115 2.77 1.318.405.203.676.305.777.473.102.168.102.982-.242 1.947Z" />
              </svg>
              Consulta gratuita por WhatsApp
            </Link>
          </div>

          <div>
            <p className="font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Páginas
            </p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Contacto
            </p>
            <address className="not-italic space-y-2 text-sm text-slate-400">
              <p>{LAWYER.city}</p>
              <a
                href={`tel:${LAWYER.phone.replace(/[\s-]/g, "")}`}
                className="block hover:text-white transition-colors"
              >
                {LAWYER.phone}
              </a>
              <a
                href={`mailto:${LAWYER.email}`}
                className="block hover:text-white transition-colors break-all"
              >
                {LAWYER.email}
              </a>
            </address>
          </div>
        </div>

        <div className="border-t border-navy-500/60 mt-12 pt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {LAWYER.name}. Todos los derechos
            reservados.
          </p>
          <p>
            El contenido de este sitio es informativo y no constituye
            asesoramiento legal.
          </p>
        </div>
      </div>
    </footer>
  );
}
