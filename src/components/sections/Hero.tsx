"use client"

import { motion } from "framer-motion"
import NextImage from "next/image"
import { Button } from "@/components/ui/button"
import { ScrollReveal, StaggerContainer, StaggerItem, PulseGlow, RotatingGear } from "@/components/animations"
import { Settings, Wrench, Truck, CheckCircle, MessageSquare, Phone, MapPin, Instagram, Sparkles, Shield, Zap, Award } from "lucide-react"
import { cn } from "@/lib/utils"

const heroStats = [
  { value: "26.1K+", label: "Seguidores en IG", icon: Instagram },
  { value: "288+", label: "Proyectos completados", icon: Settings },
  { value: "20+", label: "Marcas atendidas", icon: Award },
  { value: "10+", label: "Años de experiencia", icon: Shield },
]

const trustBadges = [
  { icon: CheckCircle, text: "Diagnóstico computarizado gratis" },
  { icon: CheckCircle, text: "Repuestos originales OEM" },
  { icon: CheckCircle, text: "Garantía escrita en todos los trabajos" },
  { icon: CheckCircle, text: "Técnicos certificados ATRA" },
]

const brands = [
  "Chevrolet", "Toyota", "Ford", "Jeep", "Dodge", 
  "Mitsubishi", "Mazda", "Nissan", "Volkswagen", "Hyundai", 
  "Honda", "Citroën", "Kia", "Peugeot"
]

export function Hero() {
  const whatsappUrl = "https://wa.me/584142435537?text=Hola%2C%20necesito%20informaci%C3%B3n%20sobre%20transmisiones%20autom%C3%A1ticas"
  const phoneUrl = "tel:+584142435537"

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-600/10 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
      <RotatingGear className="absolute top-10 right-[8%] w-40 h-40 text-white/5 hidden lg:block" />
      <RotatingGear className="absolute bottom-16 left-[4%] w-28 h-28 text-yellow-600/10 hidden lg:block" />
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="text-center lg:text-left">
            <ScrollReveal direction="up" delay={0.1} className="mb-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 text-yellow-800 text-sm font-medium border border-yellow-200"
              >
                <Sparkles className="w-4 h-4" />
                ¡Nuevo! Diagnóstico computarizado sin costo
              </motion.div>
            </ScrollReveal>

            <StaggerContainer stagger={0.15} delayChildren={0.2}>
              <StaggerItem>
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                  Especialistas en <span className="bg-gradient-to-r from-blue-400 via-yellow-400 to-blue-300 bg-clip-text text-transparent">transmisiones automáticas</span>
                </h1>
              </StaggerItem>
              
              <StaggerItem>
                <p className="mt-6 text-lg lg:text-xl text-gray-300 max-w-xl leading-relaxed">
                  Diagnóstico, reparación y reemplazo de cajas automáticas para todas las marcas. 
                  Más de 10 años devolviendo la potencia a tu vehículo.
                </p>
              </StaggerItem>

              <StaggerItem>
                <div className="mt-8 flex flex-col sm:flex-row items-center sm:items-center justify-center lg:justify-start gap-4">
                  <PulseGlow className="w-full sm:w-auto">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 text-base font-medium text-white bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg hover:from-yellow-600 hover:to-yellow-700 shadow-lg hover:shadow-xl transition-all duration-200 group"
                    >
                      <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span>WhatsApp: 0414-2435537</span>
                    </a>
                  </PulseGlow>
                  <a
                    href={phoneUrl}
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 text-base font-medium text-white border border-yellow-300/60 rounded-lg hover:bg-yellow-50 hover:text-blue-900 hover:border-yellow-500 transition-all duration-200 group"
                  >
                    <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span>Llamar: 0424-1843230</span>
                  </a>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-gray-300">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-300" />
                    <span>El Marqués, Caracas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Instagram className="w-4 h-4 text-yellow-400" />
                    <span>@chaguacarsexpress</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-blue-300" />
                    <span>Lun-Sáb 8:00-17:00</span>
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>

          <div className="relative">
            <ScrollReveal direction="right" delay={0.3}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-900/20 to-yellow-600/20 rounded-3xl blur-2xl" />
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border bg-card">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <NextImage
                      src="/trabajos/chevrolet-malibu.jpg"
                      alt="Transmisión automática en diagnóstico - Chaguacars Express"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                      priority
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-blue-950/70 to-transparent" />
                  </div>

                  <div className="grid grid-cols-3 gap-1 p-4 bg-muted">
                    {trustBadges.map((badge, index) => (
                      <motion.div
                        key={badge.text}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                        className="flex items-center gap-2 p-2 bg-card rounded-lg shadow-sm group"
                      >
                        <badge.icon className="w-4 h-4 text-yellow-600" />
                        <span className="text-xs text-gray-600">{badge.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <motion.div
              animate={{ 
                x: [0, 15, 0], 
                y: [0, -15, 0] 
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -right-8 lg:-bottom-12 lg:-right-12"
            >
              <div className="bg-card rounded-2xl shadow-xl p-4 border border-border min-w-[220px]">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-yellow-100 rounded-xl">
                    <Sparkles className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">26.1K+ seguidores</p>
                    <p className="text-sm text-gray-500">En @chaguacarsexpress</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <ScrollReveal direction="up" delay={0.8} className="mt-16">
          <motion.div className="overflow-hidden">
            <div className="flex animate-marquee gap-8 whitespace-nowrap px-4">
              {brands.flatMap((brand, i) => [
                <motion.span
                  key={`${brand}-${i}-1`}
                  className="px-6 py-2 bg-card/80 backdrop-blur-sm border border-border rounded-full text-sm font-medium text-blue-900 shadow-sm"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {brand}
                </motion.span>,
                <motion.span
                  key={`${brand}-${i}-2`}
                  className="px-6 py-2 bg-card/80 backdrop-blur-sm border border-border rounded-full text-sm font-medium text-blue-900 shadow-sm"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {brand}
                </motion.span>
              ])}
              {brands.flatMap((brand, i) => [
                <motion.span
                  key={`${brand}-${i}-3`}
                  className="px-6 py-2 bg-card/80 backdrop-blur-sm border border-border rounded-full text-sm font-medium text-blue-900 shadow-sm"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {brand}
                </motion.span>,
                <motion.span
                  key={`${brand}-${i}-4`}
                  className="px-6 py-2 bg-card/80 backdrop-blur-sm border border-border rounded-full text-sm font-medium text-blue-900 shadow-sm"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {brand}
                </motion.span>
              ])}
            </div>
          </motion.div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={1}>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
          >
            <span className="text-xs uppercase tracking-widest">Scroll para ver nuestros servicios</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" />
            </motion.div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}