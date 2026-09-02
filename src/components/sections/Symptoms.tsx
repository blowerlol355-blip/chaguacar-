/**
 * Sección de señales de falla.
 *
 * Server Component: no envía JavaScript al navegador.
 *
 * Es la pieza que más rinde en un sitio de una sola página. Cubre las búsquedas
 * que la gente hace con sus propias palabras cuando el carro ya está fallando,
 * que son distintas de las que cubre la sección de servicios y de las preguntas
 * frecuentes. Cada síntoma es un H3, así que Google puede tratarlos como
 * subtemas independientes dentro de la misma página.
 */

import { AlertTriangle, Stethoscope, MessageSquare } from "lucide-react"
import { symptoms } from "@/lib/symptoms"
import { whatsappUrl } from "@/lib/business"
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations"
import { cn } from "@/lib/utils"

export function Symptoms() {
  return (
    <section
      id="senales-de-falla"
      className="py-20 lg:py-32 bg-background relative overflow-hidden"
      aria-labelledby="sintomas-titulo"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-900 text-sm font-medium border border-blue-200 mb-4">
            <Stethoscope className="w-4 h-4" aria-hidden="true" />
            Identifica el problema
          </span>
          <h2
            id="sintomas-titulo"
            className="text-4xl lg:text-5xl font-bold text-white leading-tight"
          >
            ¿Cómo saber si tu{" "}
            <span className="bg-gradient-to-r from-blue-400 via-yellow-400 to-blue-300 bg-clip-text text-transparent">
              caja automática está fallando
            </span>
            ?
          </h2>
          <p className="mt-5 text-lg text-gray-300 leading-relaxed">
            Si tu carro no cambia de velocidad, la caja patina, se siente un
            golpe al acelerar o simplemente algo no va bien, estas son las
            señales que vemos todos los días en el taller. Si reconoces alguna,
            el diagnóstico computarizado es gratuito y te decimos exactamente
            qué tiene tu transmisión.
          </p>
        </ScrollReveal>

        <StaggerContainer
          stagger={0.06}
          delayChildren={0.1}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {symptoms.map((symptom) => (
            <StaggerItem key={symptom.title}>
              <article className="h-full flex flex-col p-6 bg-card rounded-2xl border border-border hover:border-yellow-300/60 hover:shadow-lg transition-all duration-300">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 self-start px-2.5 py-1 mb-4 rounded-full text-xs font-semibold",
                    symptom.urgency === "alta"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-800"
                  )}
                >
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  {symptom.urgency === "alta"
                    ? "No sigas manejando"
                    : "Revísalo pronto"}
                </span>

                <h3 className="font-semibold text-gray-900 leading-snug mb-2">
                  {symptom.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  {symptom.description}
                </p>
                <p className="mt-auto text-sm text-gray-500 leading-relaxed border-t border-border pt-3">
                  {symptom.cause}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal direction="up" className="max-w-3xl mx-auto mt-12 text-center">
          <p className="text-gray-300 mb-5">
            Mientras más temprano se atiende una transmisión automática, más
            barata sale la reparación. Una falla de fluido ignorada termina en
            una reconstrucción completa.
          </p>
          <a
            href={whatsappUrl(
              "Hola, mi caja automatica esta presentando una falla y quiero agendar el diagnostico"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg hover:from-yellow-600 hover:to-yellow-700 shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <MessageSquare className="w-5 h-5" aria-hidden="true" />
            Cuéntanos qué le pasa a tu carro
          </a>
        </ScrollReveal>
      </div>
    </section>
  )
}
