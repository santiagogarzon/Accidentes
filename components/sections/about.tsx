import Link from "next/link";
import { LAWYER, WHATSAPP_URL } from "@/lib/constants";
import { LogoMark } from "@/components/brand/logo";

function CredentialItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0">
      <div className="w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0" />
      <span className="text-slate-600 text-sm">{children}</span>
    </div>
  );
}

export function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block text-xs font-semibold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full mb-5">
              Quién va a analizar tu caso
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-600 mb-5 leading-tight">
              {LAWYER.name}: atención directa, sin intermediarios
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Con experiencia litigando contra compañías aseguradoras en
                Córdoba, conozco las estrategias que usan para dilatar los
                trámites o reducir las indemnizaciones. Mi trabajo es
                posicionarte en el lugar que te corresponde.
              </p>
              <p>
                Trabajo de forma personalizada: cuando me consultás, hablás
                directamente conmigo. No con un asistente ni con alguien que
                después tiene que trasladar el caso. Tu situación la analizo yo,
                y te doy una respuesta honesta sobre qué podés esperar.
              </p>
              <p>
                Creo que la claridad es parte del servicio. No voy a prometerte
                resultados que no puedo garantizar, pero sí voy a explicarte con
                precisión qué opciones tenés y cuál es la más conveniente para
                vos.
              </p>
            </div>

            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 bg-navy-600 hover:bg-navy-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
            >
              Consultame directamente →
            </Link>
          </div>

          <div>
            {/* Visual accent card */}
            <div className="bg-navy-600 rounded-3xl p-8 text-white relative overflow-hidden mb-6 border-b-4 border-brand-500">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-navy-500/40 blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-navy-700/40 blur-2xl" />
              <div className="relative">
                <LogoMark tone="dark" className="h-16 w-auto mb-5" />
                <p className="font-bold text-xl mb-1">{LAWYER.name}</p>
                <p className="text-navy-200 text-sm">{LAWYER.title}</p>
                <p className="text-navy-300 text-xs mt-1">{LAWYER.city}</p>
              </div>
            </div>

            {/* Credentials */}
            <div className="bg-sand-50 rounded-2xl border border-slate-100 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Información relevante
              </p>
              <CredentialItem>Especializado en reclamos a aseguradoras por siniestros viales</CredentialItem>
              <CredentialItem>Atención en Córdoba Capital</CredentialItem>
              <CredentialItem>{LAWYER.matricula}</CredentialItem>
              <CredentialItem>Honorarios solo sobre resultado obtenido</CredentialItem>
              <CredentialItem>Consulta inicial siempre gratuita</CredentialItem>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
