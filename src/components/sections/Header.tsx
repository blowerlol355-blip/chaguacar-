"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, MessageSquare, Phone } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Al ser un sitio de una sola página, este menú es también su índice.
 * Google lo lee para entender qué temas cubre la página, y a veces muestra
 * estos enlaces como accesos directos debajo del resultado de búsqueda.
 * Por eso las dos secciones nuevas, señales de falla y preguntas frecuentes,
 * aparecen aquí y no solo más abajo en el documento.
 */
const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Señales de falla", href: "#senales-de-falla" },
  { label: "Trabajos reales", href: "#trabajos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Preguntas frecuentes", href: "#preguntas-frecuentes" },
  { label: "Contacto", href: "#contacto" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const whatsappUrl = "https://wa.me/584142435537?text=Hola%2C%20necesito%20informaci%C3%B3n%20sobre%20transmisiones%20autom%C3%A1ticas"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-blue-950/90 backdrop-blur-md shadow-md border-b border-blue-900/40" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        {/*
          La separación mínima evita que el logotipo y el menú se toquen cuando
          la pantalla se estrecha. Cada elemento opcional aparece solo a partir
          del ancho donde cabe de verdad, en este orden: menú, nombre de la
          marca y por último el botón del teléfono.
        */}
        <div className="flex items-center justify-between gap-4 xl:gap-6 h-20">
          <Link href="/" className="flex items-center gap-3" aria-label="Chaguacars Express - Inicio">
            <div className="relative w-[72px] h-[72px] flex-shrink-0 flex items-center justify-center">
              <div className="absolute inset-0 bg-white shadow-lg animate-blob-morph" />
              <Image
                src="/logo.png"
                alt="Chaguacars Express"
                width={44}
                height={44}
                className="relative z-10 object-contain"
                priority
              />
            </div>
            <span className="hidden sm:block lg:hidden xl:block font-bold text-lg text-white leading-tight whitespace-nowrap">
              Chaguacars <span className="text-yellow-400">Express</span>
            </span>
          </Link>

          {/*
            El menú pasó de cuatro enlaces a seis. Con la separación anterior
            las etiquetas se partían en dos líneas y "Contacto" quedaba debajo
            del botón del teléfono. Ahora cada enlace ocupa una sola línea, la
            separación se ajusta al ancho de pantalla y el botón del teléfono
            solo aparece cuando de verdad hay sitio.
          */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-200 hover:text-yellow-400 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+584142435537"
              className="hidden 2xl:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white border border-white/20 rounded-lg hover:bg-white/10 transition-all duration-200 group whitespace-nowrap"
            >
              <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
              0414-2435537
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg hover:from-yellow-600 hover:to-yellow-700 shadow-md hover:shadow-lg transition-all duration-200 group"
            >
              <MessageSquare className="w-4 h-4 group-hover:scale-110 transition-transform" />
              WhatsApp
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            aria-controls="menu-movil"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="menu-movil"
          className="lg:hidden bg-blue-950 border-t border-blue-900/40 overflow-hidden animate-slide-down"
        >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-2 py-3 text-base font-medium text-gray-200 hover:text-yellow-400 border-b border-blue-900/40 last:border-b-0"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 text-base font-medium text-white bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg shadow-md"
              >
                <MessageSquare className="w-5 h-5" />
                Escribir por WhatsApp
              </a>
            </nav>
          </div>
        )}
    </header>
  )
}
