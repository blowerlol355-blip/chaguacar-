"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations"
import { MapPin, Building2, Clock, Users, Star, Trophy, Target, Heart, Settings, Shield, Wrench, Truck, Phone, MessageSquare, Instagram, Youtube, Award, Cpu, HardDrive } from "lucide-react"
import { TikTokIcon } from "@/components/icons/TikTok"
import { cn } from "@/lib/utils"

const stats = [
  { value: "26.1K+", label: "Seguidores en Instagram", icon: Instagram },
  { value: "288+", label: "Publicaciones técnicas", icon: Award },
  { value: "10+", label: "Años de experiencia", icon: Trophy },
  { value: "20+", label: "Marcas especializadas", icon: Target },
]

const values = [
  { icon: Heart, title: "Honestidad técnica", desc: "Te decimos exactamente qué necesita tu transmisión, ni más ni menos" },
  { icon: Users, title: "Atención personalizada", desc: "Un técnico dedicado explica el diagnóstico y opciones de reparación" },
  { icon: Shield, title: "Garantía real", desc: "12 meses / 20.000 km por escrito en todos nuestros trabajos" },
  { icon: Target, title: "Especialización pura", desc: "Solo transmisiones automáticas. Esa es nuestra única especialidad" },
]

const locationInfo = {
  address: "Urb. El Marqués, Av. Rómulo Gallegos, Edificio Toledo, PB, Caracas",
  phone1: "+58 414-2435537",
  phone2: "+58 424-1843230",
  email: "servicios@chaguacars.com",
  hours: "Lunes a Sábado: 8:00 - 17:00 | Domingo: Cerrado",
  mapsUrl: "https://maps.google.com/?q=Urb.+El+Marqu%C3%A9s,+Av.+R%C3%B3mulo+Gallegos,+Edificio+Toledo,+PB,+Caracas,+Venezuela",
  mapsEmbedUrl: "https://www.google.com/maps?q=Urb.+El+Marqu%C3%A9s,+Av.+R%C3%B3mulo+Gallegos,+Edificio+Toledo,+PB,+Caracas,+Venezuela&output=embed",
  whatsappUrl: "https://wa.me/584142435537",
  instagramUrl: "https://instagram.com/chaguacarsexpress",
  tiktokUrl: "https://www.tiktok.com/@chaguacars",
  youtubeUrl: "https://www.youtube.com/@servicioschaguacarsexpress3727",
}

const teamHighlights = [
  { icon: Cpu, title: "Equipo de diagnóstico", desc: "Scanners OEM para TCM/PCM de todas las marcas" },
  { icon: Wrench, title: "Taller especializado", desc: "Herramientas específicas para transmisiones automáticas" },
  { icon: Award, title: "Certificaciones ATRA", desc: "Técnicos capacitados en estándares internacionales" },
  { icon: HardDrive, title: "Stock de repuestos", desc: "Kits de reparación, solenoides, convertidores disponibles" },
]

export function About() {
  return (
    <section id="nosotros" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-900 text-sm font-medium border border-blue-200 mb-4"
          >
            <Building2 className="w-4 h-4" />
            Conoce Chaguacars Express
          </motion.span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
            Más de una década <span className="bg-gradient-to-r from-blue-400 via-yellow-400 to-blue-300 bg-clip-text text-transparent">especializados solo en transmisiones automáticas</span>
          </h2>
        </ScrollReveal>

        <StaggerContainer stagger={0.15} delayChildren={0.1} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <StaggerItem key={stat.label} delay={index * 0.05}>
              <ScrollReveal direction="up" delay={index * 0.1}>
                <Card className="text-center p-6 lg:p-8 h-full group relative overflow-hidden bg-card">
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-blue-900 to-yellow-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <stat.icon className="w-8 h-8 lg:w-10 lg:h-10 text-white" />
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-900 to-yellow-600 bg-clip-text text-transparent"
                    >
                      {stat.value}
                    </motion.div>
                    <p className="mt-2 text-gray-600 font-medium">{stat.label}</p>
                  </div>
                </Card>
              </ScrollReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <ScrollReveal direction="left">
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                Nuestros <span className="bg-gradient-to-r from-blue-400 via-yellow-400 to-blue-300 bg-clip-text text-transparent">valores</span> nos definen
              </h3>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                En Chaguacars Express creemos que la confianza se gana con transparencia técnica. 
                Por eso cada diagnóstico es honesto, cada reparación lleva repuestos de calidad y cada cliente sale sabiendo qué se hizo y por qué.
              </p>
              
              <StaggerContainer stagger={0.1} delayChildren={0.2}>
                {values.map((value, index) => (
                  <StaggerItem key={value.title} delay={index * 0.05}>
                    <ScrollReveal direction="left" delay={index * 0.1}>
                      <div className="flex gap-4 p-4 bg-card rounded-xl shadow-sm border border-border group hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-yellow-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <value.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{value.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{value.desc}</p>
                        </div>
                      </div>
                    </ScrollReveal>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </ScrollReveal>
          </div>

          <div className="relative">
            <ScrollReveal direction="right">
              <div className="space-y-4">
                <Card className="overflow-hidden relative">
                  <div className="aspect-video relative overflow-hidden">
                    <iframe
                      src={locationInfo.mapsEmbedUrl}
                      className="absolute inset-0 w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Ubicación de Chaguacars Express"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-yellow-600 rounded-xl flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Nuestra Ubicación</p>
                        <p className="text-sm text-gray-500">{locationInfo.address}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="p-3 bg-muted rounded-lg">
                        <Clock className="w-5 h-5 text-blue-900 mb-1" />
                        <p className="text-sm font-medium text-gray-900">Horario</p>
                        <p className="text-xs text-gray-500">{locationInfo.hours}</p>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <Instagram className="w-5 h-5 text-yellow-600 mb-1" />
                        <p className="text-sm font-medium text-gray-900">Instagram</p>
                        <p className="text-xs text-gray-500">@chaguacarsexpress</p>
                      </div>
                    </div>
                    <div className="flex gap-3 mb-3">
                      <a
                        href={locationInfo.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-yellow-500 rounded-lg hover:bg-yellow-600 shadow-lg hover:shadow-xl transition-all duration-200 group"
                      >
                        <MessageSquare className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        WhatsApp
                      </a>
                      <a
                        href={locationInfo.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-yellow-600 border border-yellow-300 rounded-lg hover:bg-yellow-50 hover:border-yellow-500 transition-all duration-200 group"
                      >
                        <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        Instagram
                      </a>
                    </div>
                    <div className="flex gap-3">
                      <a
                        href={locationInfo.tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-500 transition-all duration-200 group"
                      >
                        <TikTokIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        TikTok
                      </a>
                      <a
                        href={locationInfo.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 border border-red-300 rounded-lg hover:bg-red-50 hover:border-red-500 transition-all duration-200 group"
                      >
                        <Youtube className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        YouTube
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <StaggerContainer stagger={0.1} delayChildren={0.3}>
                  {teamHighlights.map((item, index) => (
                    <StaggerItem key={item.title} delay={index * 0.05}>
                      <Card className="p-4 bg-card border-border hover:border-yellow-200 transition-colors group">
                        <div className="flex gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-yellow-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <item.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{item.title}</p>
                            <p className="text-sm text-gray-500">{item.desc}</p>
                          </div>
                        </div>
                      </Card>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}