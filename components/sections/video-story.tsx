import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/constants";
import { LoopVideo } from "@/components/media/loop-video";

/** Short illustrative story: the low offer, then the consultation. */
export function VideoStory() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-block text-xs font-semibold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full mb-5">
              Antes de firmar
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-600 mb-5 leading-tight">
              Si la aseguradora te ofrece la mitad, no tenés por qué aceptarlo
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed mb-8">
              <p>
                Es muy común: después del choque llega una oferta rápida y baja,
                con la idea de que la aceptes para cerrar el tema.
              </p>
              <p>
                Antes de responder, mandanos la oferta y lo que tengas del
                accidente. Revisamos si el monto es razonable y te decimos con
                claridad cuánto podría corresponderte.
              </p>
            </div>
            <ul className="grid sm:grid-cols-3 gap-3 mb-8">
              {[
                ["1", "Nos mandás la oferta"],
                ["2", "La revisamos sin cargo"],
                ["3", "Te decimos si conviene"],
              ].map(([n, t]) => (
                <li key={n} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-sand-50 px-4 py-3">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-brand-500 text-sm font-bold text-white">
                    {n}
                  </span>
                  <span className="text-sm font-semibold text-navy-700">{t}</span>
                </li>
              ))}
            </ul>
            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold px-7 py-3.5 rounded-xl transition-colors shadow-lg shadow-brand-500/25"
            >
              Mandanos tu oferta por WhatsApp →
            </Link>
          </div>

          <div className="order-1 lg:order-2 mx-auto">
            <div className="rounded-[2.2rem] bg-navy-600 p-2.5 shadow-2xl shadow-navy-900/30 ring-1 ring-navy-500/40">
              <LoopVideo
                src="/media/consulta-abogado.mp4"
                poster="/media/consulta-abogado-poster.jpg"
                label="Recreación: una persona muestra las fotos de su auto chocado en una consulta"
                note="Recreación ilustrativa"
                className="w-[270px] sm:w-[300px] aspect-[9/16] rounded-[1.8rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
