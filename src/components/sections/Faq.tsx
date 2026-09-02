/**
 * Seccion de preguntas frecuentes.
 *
 * Server Component a proposito: usa <details> y <summary> nativos del navegador
 * para desplegar cada respuesta, asi que no envia ni un byte de JavaScript.
 *
 * Ademas el texto de todas las respuestas viaja en el HTML inicial (details
 * oculta visualmente pero el contenido esta en el DOM), que es justo lo que
 * Google necesita para indexar las busquedas de cola larga tipo
 * "cuanto cuesta reparar una caja automatica en Caracas".
 */

import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react"
import { faqs } from "@/lib/faq"
import { whatsappUrl } from "@/lib/business"

export function Faq() {
  return (
    <section
      id="preguntas-frecuentes"
      className="py-20 lg:py-32 bg-background relative overflow-hidden"
      aria-labelledby="faq-titulo"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,var(--tw-gradient-stops))] from-yellow-600/10 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 text-yellow-800 text-sm font-medium border border-yellow-200 mb-4">
            <HelpCircle className="w-4 h-4" />
            Preguntas frecuentes
          </span>
          <h2
            id="faq-titulo"
            className="text-4xl lg:text-5xl font-bold text-white leading-tight"
          >
            Lo que más nos preguntan sobre{" "}
            <span className="bg-gradient-to-r from-blue-400 via-yellow-400 to-blue-300 bg-clip-text text-transparent">
              cajas automáticas en Caracas
            </span>
          </h2>
          <p className="mt-5 text-lg text-gray-300 leading-relaxed">
            Respuestas directas sobre costos, tiempos, garantía y señales de
            falla en tu transmisión automática. Si tu duda no está aquí,
            escríbenos por WhatsApp.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-border bg-card overflow-hidden transition-colors hover:border-yellow-300/60"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 lg:p-6 font-semibold text-gray-900 marker:content-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-base lg:text-lg leading-snug">
                  {faq.question}
                </h3>
                <ChevronDown
                  className="w-5 h-5 flex-shrink-0 text-yellow-600 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 lg:px-6 pb-5 lg:pb-6 -mt-1">
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-10 text-center">
          <p className="text-gray-300 mb-4">
            ¿Tienes otra duda sobre tu caja automática?
          </p>
          <a
            href={whatsappUrl(
              "Hola, tengo una duda sobre la caja automatica de mi vehiculo"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg hover:from-yellow-600 hover:to-yellow-700 shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <MessageSquare className="w-5 h-5" aria-hidden="true" />
            Pregúntanos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
