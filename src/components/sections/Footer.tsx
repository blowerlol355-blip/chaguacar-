"use client"

import Link from "next/link"
import Image from "next/image"
import { ScrollReveal } from "@/components/animations"
import { Settings, MapPin, Phone, MessageSquare, Mail, Facebook, Instagram, Youtube, Twitter, CheckCircle, Wrench, Award, Shield, Instagram as InstagramIcon } from "lucide-react"
import { TikTokIcon } from "@/components/icons/TikTok"

const footerData = {
  brand: {
    name: "Chaguacars Express",
    tagline: "Especialistas en transmisiones automáticas",
    description: "Más de 10 años diagnosticando, reparando y reemplazando cajas automáticas. Técnicos certificados, repuestos OEM, garantía escrita.",
  },
  contact: {
    address: "Urb. El Marqués, Av. Rómulo Gallegos, Edificio Toledo, PB, Caracas",
    phone1: "+58 414-2435537",
    phone2: "+58 424-1843230",
    email: "servicios@chaguacars.com",
    hours: "Lun-Sáb 8:00-17:00",
  },
  links: {
    company: [
      { label: "Nosotros", href: "#nosotros" },
      { label: "Nuestros Valores", href: "#nosotros" },
      { label: "Certificaciones", href: "#nosotros" },
      { label: "Trabaja con nosotros", href: "#" },
    ],
    services: [
      { label: "Diagnóstico Computarizado", href: "#servicios" },
      { label: "Reparación Transmisiones", href: "#servicios" },
      { label: "Reemplazo Cajas Automáticas", href: "#servicios" },
      { label: "Mantenimiento Preventivo", href: "#servicios" },
    ],
    support: [
      { label: "Preguntas Frecuentes", href: "#contacto" },
      { label: "Política de Privacidad", href: "#" },
      { label: "Términos y Condiciones", href: "#" },
      { label: "Contacto Directo", href: "#contacto" },
    ],
  },
  certifications: [
    "Técnicos Certificados ATRA",
    "Garantía 12 meses / 20.000 km",
    "Repuestos OEM Originales",
    "Diagnóstico Gratis con Reparación",
  ],
}

const socialLinks = [
  { icon: InstagramIcon, href: "https://instagram.com/chaguacarsexpress", label: "Instagram", color: "hover:text-yellow-400" },
  { icon: TikTokIcon, href: "https://www.tiktok.com/@chaguacars", label: "TikTok", color: "hover:text-pink-400" },
  { icon: Youtube, href: "https://www.youtube.com/@servicioschaguacarsexpress3727", label: "YouTube", color: "hover:text-red-400" },
  { icon: Facebook, href: "#", label: "Facebook", color: "hover:text-blue-400" },
  { icon: MessageSquare, href: "https://wa.me/584142435537", label: "WhatsApp", color: "hover:text-yellow-400" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()
  const whatsappUrl = "https://wa.me/584142435537?text=Hola%2C%20necesito%20informaci%C3%B3n%20sobre%20transmisiones%20autom%C3%A1ticas"

  return (
    <footer className="bg-blue-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-yellow-600/10" />
      
      <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          <div className="lg:col-span-2">
            <ScrollReveal direction="up">
              <Link href="/" className="flex items-center gap-3 mb-6" aria-label="Chaguacars Express - Inicio">
                <Image src="/logo.png" alt="" width={48} height={48} className="rounded-full" />
                <span className="text-2xl font-bold bg-gradient-to-r from-white to-yellow-300 bg-clip-text text-transparent">
                  {footerData.brand.name}
                </span>
              </Link>
              <p className="text-gray-400 text-lg mb-6 max-w-xs">{footerData.brand.description}</p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={`w-10 h-10 bg-blue-900 border border-blue-800 rounded-xl flex items-center justify-center text-gray-400 transition-all duration-300 group ${social.color}`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {footerData.certifications.map((cert, index) => (
                  <ScrollReveal key={cert} direction="up" delay={index * 0.05}>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-900 border border-blue-800 rounded-full text-xs text-gray-300">
                      <CheckCircle className="w-3 h-3 text-yellow-400" />
                      {cert}
                    </span>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <div>
            <ScrollReveal direction="up" delay={0.1}>
              <h4 className="font-semibold text-lg mb-4">Empresa</h4>
              <nav className="space-y-3">
                {footerData.links.company.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                  >
                    <Settings className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                ))}
              </nav>
            </ScrollReveal>
          </div>

          <div>
            <ScrollReveal direction="up" delay={0.2}>
              <h4 className="font-semibold text-lg mb-4">Servicios</h4>
              <nav className="space-y-3">
                {footerData.links.services.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                  >
                    <CheckCircle className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                ))}
              </nav>
            </ScrollReveal>
          </div>

          <div>
            <ScrollReveal direction="up" delay={0.3}>
              <h4 className="font-semibold text-lg mb-4">Contacto</h4>
              <address className="space-y-3 not-italic text-gray-400">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>{footerData.contact.address}</span>
                </div>
                <a href={`tel:${footerData.contact.phone1}`} className="flex items-center gap-3 hover:text-white transition-colors group">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>{footerData.contact.phone1}</span>
                </a>
                <a href={`tel:${footerData.contact.phone2}`} className="flex items-center gap-3 hover:text-white transition-colors group">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>{footerData.contact.phone2}</span>
                </a>
                <a href={`mailto:${footerData.contact.email}`} className="flex items-center gap-3 hover:text-white transition-colors group">
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <span>{footerData.contact.email}</span>
                </a>
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 flex-shrink-0 text-yellow-400" />
                  <span>{footerData.contact.hours}</span>
                </div>
              </address>
            </ScrollReveal>
          </div>
        </div>

        <ScrollReveal direction="up" delay={0.4} className="pt-8 border-t border-blue-800">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} {footerData.brand.name}. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <Link href="#nosotros" className="hover:text-white transition-colors">Aviso de Privacidad</Link>
              <Link href="#nosotros" className="hover:text-white transition-colors">Términos y Condiciones</Link>
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition-colors group"
              >
                <MessageSquare className="w-4 h-4 group-hover:scale-110 transition-transform" />
                WhatsApp
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  )
}