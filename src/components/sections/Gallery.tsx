"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ScrollReveal, StaggerContainer, StaggerItem, DriveInReveal, RotatingGear, WrenchTighten } from "@/components/animations"
import { Wrench, Camera, Droplet } from "lucide-react"

const jobs = [
  { src: "/trabajos/chevrolet-cruze.jpg", title: "Chevrolet Cruze", desc: "Cambio de fluido ATF con productos OEM" },
  { src: "/trabajos/toyota-corolla.jpg", title: "Toyota Corolla", desc: "Diagnóstico y reparación de transmisión" },
  { src: "/trabajos/ford-ecosport.jpg", title: "Ford EcoSport", desc: "Reparación especializada en taller" },
  { src: "/trabajos/ford-fiesta.jpg", title: "Ford Fiesta", desc: "Servicio de transmisión automática" },
  { src: "/trabajos/chevrolet-malibu.jpg", title: "Chevrolet Malibu", desc: "Diagnóstico computarizado" },
  { src: "/trabajos/toyota-land-cruiser.jpg", title: "Toyota Land Cruiser", desc: "Mantenimiento preventivo" },
  { src: "/trabajos/mercedes-clase-a.jpg", title: "Mercedes Clase A", desc: "Revisión completa de transmisión" },
  { src: "/trabajos/valvula-solenoides.jpg", title: "Cuerpo de válvulas", desc: "Solenoides diagnosticados y reparados" },
]

const fluids = [
  { src: "/trabajos/fluido-toyota-atf.jpg", label: "Toyota ATF WS" },
  { src: "/trabajos/fluido-ford-motorcraft.jpg", label: "Ford Motorcraft" },
  { src: "/trabajos/fluido-motul-4100.jpg", label: "Motul 4100" },
  { src: "/trabajos/fluido-acdelco-dexron.jpg", label: "ACDelco Dexron VI" },
]

export function Gallery() {
  return (
    <section id="trabajos" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      <RotatingGear className="absolute -top-10 -right-10 w-64 h-64 text-white/5" />
      <RotatingGear className="absolute -bottom-16 -left-16 w-72 h-72 text-yellow-600/5" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-900 text-sm font-medium border border-blue-200 mb-4"
          >
            <Camera className="w-4 h-4" />
            Fotos reales del taller
          </motion.span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
            Trabajos <span className="bg-gradient-to-r from-blue-400 via-yellow-400 to-blue-300 bg-clip-text text-transparent">reales</span>, sin poses
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Placas cubiertas por privacidad de nuestros clientes. El trabajo, tal como sale del taller.
          </p>
        </ScrollReveal>

        <StaggerContainer stagger={0.08} delayChildren={0.1} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {jobs.map((job, index) => (
            <StaggerItem key={job.src}>
              <DriveInReveal delay={index * 0.05}>
                <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-shadow duration-300">
                  <Image
                    src={job.src}
                    alt={job.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="font-semibold text-white text-sm">{job.title}</p>
                    <p className="text-xs text-white/70 mt-0.5">{job.desc}</p>
                  </div>
                  <WrenchTighten className="absolute top-3 right-3 w-8 h-8 bg-yellow-500/90 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <Wrench className="w-4 h-4 text-blue-900" />
                  </WrenchTighten>
                </div>
              </DriveInReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal direction="up">
          <div className="bg-card rounded-3xl p-8 lg:p-10 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-8 justify-center">
              <Droplet className="w-5 h-5 text-yellow-600" />
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900">
                Repuestos y fluidos OEM que usamos
              </h3>
            </div>
            <StaggerContainer stagger={0.1} delayChildren={0.1} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {fluids.map((fluid) => (
                <StaggerItem key={fluid.src}>
                  <div className="group relative aspect-square rounded-xl overflow-hidden border border-border bg-muted">
                    <Image
                      src={fluid.src}
                      alt={fluid.label}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-blue-950/80 backdrop-blur-sm px-3 py-2">
                      <p className="text-xs font-medium text-white text-center">{fluid.label}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
