import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/constants";

function DocIcon() {
  return (
    <svg className="w-5 h-5 text-navy-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg className="w-5 h-5 text-brand-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}

const essential = [
  "DNI del afectado",
  "Acta policial o denuncia del accidente",
  "Historia clínica o certificado médico",
  "Fotos del daño y de la escena",
  "Datos del otro conductor y su aseguradora",
  "Denuncia del siniestro (si ya la hiciste)",
];

const useful = [
  "Oferta recibida de la aseguradora (si ya hubo una)",
  "Mensajes o comunicaciones con la aseguradora",
  "Presupuesto de reparación del vehículo",
  "Recibos de gastos médicos",
  "Datos de testigos del accidente",
  "Partes médicas o certificados de incapacidad",
];

export function Documentation() {
  return (
    <section className="py-20 bg-sand-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-600 mb-4">
            Qué puede servir para analizar tu caso
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            No hace falta que tengas todo listo. Pero si contás con alguno de estos
            documentos, pueden ser útiles para evaluar mejor tu situación.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <figure className="relative md:col-span-2 lg:col-span-1 min-h-[260px] overflow-hidden rounded-2xl shadow-card">
            <Image
              src="/media/documentacion-reclamo.jpg"
              alt="Carpeta, formulario de reclamo, lapicera, celular y llaves del auto sobre un escritorio"
              fill
              sizes="(min-width: 1024px) 370px, (min-width: 768px) 700px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-900/85 to-transparent p-5 pt-16">
              <p className="text-white font-semibold leading-snug">
                Con lo que tengas a mano alcanza para empezar.
              </p>
            </div>
          </figure>
          <div className="bg-white rounded-2xl border border-slate-100 p-7 shadow-card">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 className="font-bold text-navy-700 text-base">
                Documentos que pueden ayudar
              </h3>
            </div>
            <ul className="space-y-3">
              {essential.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <DocIcon />
                  <span className="text-slate-600 text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-7 shadow-card">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-navy-700 text-base">
                También puede ser útil
              </h3>
            </div>
            <ul className="space-y-3">
              {useful.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <PlusIcon />
                  <span className="text-slate-600 text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-navy-600 rounded-2xl p-6 md:p-8 text-center">
          <p className="text-white font-semibold text-base md:text-lg mb-2">
            Si no tenés todo, igual podés consultarnos.
          </p>
          <p className="text-navy-200 text-sm mb-5">
            Lo importante es empezar. Después vemos qué documentación conseguir.
          </p>
          <Link
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-navy-600 font-bold px-6 py-3 rounded-xl text-sm hover:bg-slate-100 transition-colors"
          >
            Escribir por WhatsApp →
          </Link>
        </div>
      </div>
    </section>
  );
}
