"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollReveal, StaggerContainer, StaggerItem, PulseGlow } from "@/components/animations"
import { MessageSquare, Phone, MapPin, Mail, Clock, CheckCircle, ArrowRight, Send, Settings, Instagram, Youtube, Wrench } from "lucide-react"
import { TikTokIcon } from "@/components/icons/TikTok"
import { cn } from "@/lib/utils"

const contactInfo = {
  whatsapp: "584142435537",
  phone1: "+58 414-2435537",
  phone2: "+58 424-1843230",
  email: "servicios@chaguacars.com",
  address: "Urb. El Marqués, Av. Rómulo Gallegos, Edificio Toledo, PB, Caracas",
  hours: "Lun-Sáb 8:00-17:00",
  instagramUrl: "https://instagram.com/chaguacarsexpress",
  tiktokUrl: "https://www.tiktok.com/@chaguacars",
  youtubeUrl: "https://www.youtube.com/@servicioschaguacarsexpress3727",
  mapsUrl: "https://maps.google.com/?q=Urb.+El+Marqu%C3%A9s,+Av.+R%C3%B3mulo+Gallegos,+Edificio+Toledo,+PB,+Caracas,+Venezuela",
  defaultMessage: "Hola, necesito información sobre diagnóstico/reparación de transmisión automática",
}

const contactMethods = [
  {
    icon: MessageSquare,
    title: "WhatsApp Principal",
    desc: "Respuesta en minutos - Diagnóstico gratis",
    action: "Escribir ahora",
    variant: "whatsapp" as const,
    href: `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(contactInfo.defaultMessage)}`,
    color: "text-yellow-600",
    bg: "bg-yellow-100",
    gradient: "from-yellow-500 to-yellow-600",
  },
  {
    icon: Phone,
    title: "Llamar Directo",
    desc: "Atención técnica inmediata 0414-2435537",
    action: "Llamar ahora",
    variant: "default" as const,
    href: `tel:+584142435537`,
    color: "text-blue-900",
    bg: "bg-blue-100",
    gradient: "from-blue-900 to-blue-700",
  },
  {
    icon: Phone,
    title: "Segunda Línea",
    desc: "Disponible 0424-1843230",
    action: "Llamar ahora",
    variant: "default" as const,
    href: `tel:+584241843230`,
    color: "text-blue-700",
    bg: "bg-blue-100",
    gradient: "from-blue-700 to-blue-900",
  },
  {
    icon: Instagram,
    title: "Instagram",
    desc: "Ver trabajos @chaguacarsexpress",
    action: "Ver perfil",
    variant: "outline" as const,
    href: contactInfo.instagramUrl,
    color: "text-yellow-600",
    bg: "bg-yellow-100",
    gradient: "from-yellow-500 to-yellow-600",
  },
  {
    icon: TikTokIcon,
    title: "TikTok",
    desc: "Videos y tips @chaguacars",
    action: "Ver perfil",
    variant: "outline" as const,
    href: contactInfo.tiktokUrl,
    color: "text-gray-200",
    bg: "bg-gray-100",
    gradient: "from-gray-700 to-gray-900",
  },
  {
    icon: Youtube,
    title: "YouTube",
    desc: "Reparaciones paso a paso en video",
    action: "Ver canal",
    variant: "outline" as const,
    href: contactInfo.youtubeUrl,
    color: "text-red-500",
    bg: "bg-red-100",
    gradient: "from-red-600 to-red-700",
  },
]

const faqs = [
  { q: "¿El diagnóstico tiene costo?", a: "El escaneo computarizado es GRATIS si realizas la reparación con nosotros. Solo cobramos la mano de obra de diagnóstico si decides no reparar." },
  { q: "¿Qué marcas de transmisiones reparan?", a: "Todas: Chevrolet, Toyota, Ford, Jeep, Dodge, Mitsubishi, Mazda, Nissan, VW, Hyundai, Honda, Citroën, Kia, Peugeot y más." },
  { q: "¿Cuánto tarda una reparación?", a: "Diagnóstico: 2-3 horas. Reparación kit: 1-2 días. Reconstrucción completa: 3-5 días. Reemplazo: 24-48 hrs si hay stock." },
  { q: "¿Dan garantía por escrito?", a: "Sí, 12 meses o 20.000 km (lo que ocurra primero) en todos los trabajos. La garantía cubre mano de obra y repuestos instalados." },
  { q: "¿Usan repuestos originales?", a: "Siempre repuestos OEM o equivalentes de primera calidad (kits TransTec, Sonnax, convertidores Precision, etc.). No usamos genéricos." },
  { q: "¿Hacen mantenimiento preventivo?", a: "Sí, cambio de fluido ATF + filtro + limpieza cárter cada 40-60k km según fabricante. Previene fallas costosas." },
]

const getButtonStyles = (variant: string) => {
  const base = "inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 group"
  switch (variant) {
    case "whatsapp":
      return `${base} bg-yellow-500 text-blue-900 hover:bg-yellow-600 shadow-lg hover:shadow-xl`
    case "default":
      return `${base} bg-blue-900 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl`
    case "outline":
      return `${base} border border-gray-600 text-gray-300 hover:border-yellow-500 hover:text-white hover:bg-gray-800`
    default:
      return base
  }
}

export function Contact() {
  const whatsappUrl = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(contactInfo.defaultMessage)}`

  return (
    <section id="contacto" className="py-20 lg:py-32 bg-blue-950 relative overflow-hidden text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,var(--tw-gradient-stops))] from-blue-900/30 via-transparent to-yellow-600/20" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/50 text-yellow-300 text-sm font-medium border border-blue-800 mb-4"
          >
            <Send className="w-4 h-4" />
            Contacto directo al taller
          </motion.span>
          <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
            ¿Listo para resolver tu <span className="bg-gradient-to-r from-blue-400 via-yellow-400 to-blue-300 bg-clip-text text-transparent">transmisión</span>?
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Escríbenos por WhatsApp, llámanos o visítanos. Diagnóstico computarizado gratis con tu reparación.
          </p>
        </ScrollReveal>

        <StaggerContainer stagger={0.1} delayChildren={0.1} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <StaggerItem key={method.title} delay={index * 0.05}>
              <ScrollReveal direction="up" delay={index * 0.1}>
                <Card className={cn("h-full group relative overflow-hidden border-gray-800 bg-gray-800/50 backdrop-blur-sm", method.bg.replace("bg-", "bg-").replace("100", "900/30"))}>
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                    style={{ background: `linear-gradient(135deg, transparent, ${method.gradient.replace("from-", "").replace("to-", "").replace("via-", "")}15)` }} />
                  <CardContent className="relative z-10 p-6">
                    <div className="flex items-start gap-4">
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0", method.bg.replace("100", "900/50"))}>
                        <method.icon className={cn("w-7 h-7", method.color)} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-1">{method.title}</h3>
                        <p className="text-gray-400 text-sm mb-4">{method.desc}</p>
                        <a
                          href={method.href}
                          target={method.href.startsWith("http") ? "_blank" : undefined}
                          rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className={cn(getButtonStyles(method.variant), "group")}
                        >
                          <span>{method.action}</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <ScrollReveal direction="left">
              <h3 className="text-3xl lg:text-4xl font-bold mb-8 leading-tight">
                Preguntas <span className="bg-gradient-to-r from-blue-400 to-yellow-400 bg-clip-text text-transparent">frecuentes</span>
              </h3>
              
              <StaggerContainer stagger={0.08} delayChildren={0.2}>
                {faqs.map((faq, index) => (
                  <StaggerItem key={faq.q} delay={index * 0.05}>
                    <ScrollReveal direction="left" delay={index * 0.05}>
                      <details className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden">
                        <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                          <span className="font-medium text-white pr-4">{faq.q}</span>
                          <Settings className="w-5 h-5 text-yellow-400 flex-shrink-0 rotate-0 group-open:rotate-90 transition-transform duration-200" />
                        </summary>
                        <div className="px-5 pb-5 text-gray-300 border-t border-gray-700 animate-in slide-in-from-top-2 duration-200">
                          {faq.a}
                        </div>
                      </details>
                    </ScrollReveal>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </ScrollReveal>
          </div>

          <div>
            <ScrollReveal direction="right">
              <Card className="h-full bg-gray-800/50 backdrop-blur-sm border-gray-700 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-yellow-600/20" />
                <CardHeader className="relative z-10 border-gray-700">
                  <CardTitle className="text-2xl flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-blue-900" />
                    </div>
                    Escríbenos por WhatsApp
                  </CardTitle>
                  <p className="text-gray-400 mt-2">Respondemos en minutos. Horario: {contactInfo.hours}</p>
                </CardHeader>
                <CardContent className="relative z-10 space-y-4">
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-gray-300">Tu mensaje</label>
                    <textarea
                      defaultValue={contactInfo.defaultMessage}
                      rows={4}
                      className="w-full bg-blue-950 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all resize-none"
                      placeholder="Cuéntanos los síntomas de tu transmisión..."
                    />
                  </div>
                  
                  <PulseGlow className="w-full">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-3 w-full px-6 py-4 text-lg font-medium text-blue-900 bg-yellow-500 rounded-lg hover:bg-yellow-600 shadow-lg hover:shadow-xl transition-all duration-200 group"
                    >
                      <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="font-medium">Enviar por WhatsApp</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </PulseGlow>

                  <div className="pt-4 border-t border-gray-700">
                    <p className="text-sm text-gray-500 text-center">
                      Al contactarnos, aceptas nuestra{" "}
                      <a href="#" className="text-yellow-400 hover:underline">Política de Privacidad</a>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>

        <ScrollReveal direction="up" delay={0.5} className="mt-16">
          <div className="text-center pt-8 border-t border-gray-800">
            <p className="text-gray-500">
              Síguenos para ver trabajos reales, promociones y tips de mantenimiento
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {[
                { icon: MessageSquare, href: whatsappUrl, label: "WhatsApp", color: "text-yellow-400 hover:text-yellow-300" },
                { icon: Instagram, href: contactInfo.instagramUrl, label: "Instagram", color: "text-yellow-400 hover:text-yellow-300" },
                { icon: TikTokIcon, href: contactInfo.tiktokUrl, label: "TikTok", color: "text-gray-300 hover:text-white" },
                { icon: Youtube, href: contactInfo.youtubeUrl, label: "YouTube", color: "text-red-400 hover:text-red-300" },
                { icon: Phone, href: `tel:+584142435537`, label: "Llamar", color: "text-blue-400 hover:text-blue-300" },
                { icon: MapPin, href: contactInfo.mapsUrl, label: "Ubicación", color: "text-yellow-400 hover:text-yellow-300" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`w-12 h-12 bg-gray-800 border border-gray-700 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:border-yellow-500 hover:bg-gray-700 transition-all duration-300 group ${social.color}`}
                  aria-label={social.label}
                >
                  <social.icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}