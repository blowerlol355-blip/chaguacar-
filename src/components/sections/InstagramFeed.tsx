"use client"

import { motion } from "framer-motion"
import NextImage from "next/image"
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations"
import { Instagram, Youtube, MessageSquare, Heart, Share2, ExternalLink, Settings, Wrench, Truck, CheckCircle, Search, RotateCcw, Settings as SettingsIcon } from "lucide-react"
import { TikTokIcon } from "@/components/icons/TikTok"
import { cn } from "@/lib/utils"

const instagramPosts = [
  {
    id: 1,
    image: "/trabajos/chevrolet-cruze.jpg",
    title: "CAMBIO DE FLUIDO ATF",
    description: "Fluido ACDelco Dexron VI 100% sintético instalado con equipo de última generación. Marcas: Chevrolet, Toyota, Ford, Jeep, Dodge, Mitsubishi, Mazda, Nissan, VW, Hyundai, Honda",
    likes: "1.2K",
    comments: "89",
    type: "reel",
    service: "Mantenimiento",
  },
  {
    id: 2,
    image: "/trabajos/toyota-corolla.jpg",
    title: "¿BUSCAS LA TRANSMISIÓN AUTOMÁTICA DE TU VEHÍCULO?",
    description: "DIAGNÓSTICO - REPARACIÓN - REEMPLAZO. Marcas: Citroën, Nissan, Mitsubishi, Kia, Toyota, Chevrolet, Jeep, Peugeot",
    likes: "2.1K",
    comments: "156",
    type: "carousel",
    service: "Diagnóstico",
  },
  {
    id: 3,
    image: "/trabajos/toyota-land-cruiser.jpg",
    title: "MANTENIMIENTO PREVENTIVO - Toyota Land Cruiser",
    description: "Cambio de fluido ATF + filtro + limpieza de cárter. Kit de reparación OEM disponible según diagnóstico",
    likes: "3.4K",
    comments: "234",
    type: "post",
    service: "Mantenimiento",
  },
  {
    id: 4,
    image: "/trabajos/chevrolet-malibu.jpg",
    title: "DIAGNÓSTICO COMPUTARIZADO GRATIS",
    description: "Escaneo TCM/PCM sin costo si reparas con nosotros. Equipo OEM para todas las marcas. Agenda tu cita por WhatsApp",
    likes: "987",
    comments: "67",
    type: "post",
    service: "Diagnóstico",
  },
  {
    id: 5,
    image: "/trabajos/ford-ecosport.jpg",
    title: "REPARACIÓN ESPECIALIZADA EN TALLER",
    description: "Ford EcoSport en reparación con técnicos certificados y repuestos OEM. Garantía escrita en todos los trabajos",
    likes: "1.5K",
    comments: "92",
    type: "reel",
    service: "Reparación",
  },
  {
    id: 6,
    image: "/trabajos/valvula-solenoides.jpg",
    title: "CUERPO DE VÁLVULAS Y SOLENOIDES",
    description: "¿Vibración al arrancar? ¿Golpes en los cambios? Diagnosticamos y reparamos solenoides con garantía escrita",
    likes: "876",
    comments: "45",
    type: "post",
    service: "Reparación",
  },
]

const highlights = [
  { icon: Search, title: "Diagnóstico", desc: "Escaneo gratis con reparación", color: "from-blue-900 to-blue-700" },
  { icon: Wrench, title: "Reparación", desc: "Kits OEM + garantía 12 meses", color: "from-yellow-600 to-yellow-700" },
  { icon: RotateCcw, title: "Reemplazo", desc: "Transmisiones grado A 24-48h", color: "from-blue-700 to-blue-900" },
  { icon: SettingsIcon, title: "Mantenimiento", desc: "ATF + filtro cada 40-60k km", color: "from-yellow-600 to-yellow-700" },
]

export function InstagramFeed() {
  const instagramUrl = "https://instagram.com/chaguacarsexpress"
  const tiktokUrl = "https://www.tiktok.com/@chaguacars"
  const youtubeUrl = "https://www.youtube.com/@servicioschaguacarsexpress3727"
  const whatsappUrl = "https://wa.me/584142435537?text=Hola%2C%20vi%20su%20publicaci%C3%B3n%20en%20Instagram%20y%20necesito%20informaci%C3%B3n"

  return (
    <section id="instagram" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-600/10 via-transparent to-blue-900/10" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-3" />
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 text-yellow-800 text-sm font-medium border border-yellow-200 mb-4"
          >
            <Instagram className="w-4 h-4" />
            Síguenos en @chaguacarsexpress
          </motion.div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
            Trabajos reales, <span className="bg-gradient-to-r from-blue-400 via-yellow-400 to-blue-300 bg-clip-text text-transparent">resultados reales</span>
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            26.1K+ seguidores confían en nuestro contenido técnico diario
          </p>
        </ScrollReveal>

        <StaggerContainer stagger={0.1} delayChildren={0.1} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {highlights.map((highlight, index) => (
            <StaggerItem key={highlight.title} delay={index * 0.05}>
              <ScrollReveal direction="up" delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="group relative p-6 bg-card rounded-2xl border border-border hover:border-yellow-200 hover:shadow-xl transition-all duration-300 overflow-hidden h-full"
                >
                  <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br", highlight.color)}>
                    <highlight.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-yellow-600 transition-colors">{highlight.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{highlight.desc}</p>
                </motion.div>
              </ScrollReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <StaggerContainer stagger={0.12} delayChildren={0.1} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {instagramPosts.map((post, index) => (
            <StaggerItem key={post.id} delay={index * 0.05}>
              <ScrollReveal direction="up" delay={index * 0.1}>
                <motion.article
                  whileHover={{ y: -8 }}
                  className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-yellow-200 hover:shadow-2xl transition-all duration-500"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <NextImage
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="flex gap-3 p-4">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-12 h-12 bg-yellow-500/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-yellow-500/30"
                          aria-label="Ver en Instagram"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-12 h-12 bg-yellow-500/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-yellow-500/30"
                          aria-label="Compartir"
                        >
                          <Share2 className="w-5 h-5" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center"
                          aria-label="WhatsApp directo"
                          onClick={() => window.open(whatsappUrl, '_blank')}
                        >
                          <MessageSquare className="w-5 h-5 text-blue-900" />
                        </motion.button>
                      </div>
                    </div>

                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full backdrop-blur-sm ${post.type === "reel" ? "bg-yellow-600/90 text-blue-900" : post.type === "carousel" ? "bg-blue-900/90 text-white" : "bg-blue-700/90 text-white"}`}>
                        {post.type === "reel" && <span className="flex items-center gap-1"><Settings className="w-3 h-3" /> Reel</span>}
                        {post.type === "carousel" && <span className="flex items-center gap-1"><RotateCcw className="w-3 h-3" /> Carrusel</span>}
                        {post.type === "post" && <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Post</span>}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs font-medium text-white">
                        {post.service}
                      </span>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1"><Heart className="w-4 h-4" /> {post.likes}</span>
                        <span className="flex items-center gap-1"><MessageSquare className="w-4 h-4" /> {post.comments}</span>
                      </div>
                    </div>

                  </div>

                  <div className="p-5">
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-yellow-600 transition-colors">{post.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">{post.description}</p>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-yellow-600 hover:text-yellow-700 transition-colors group"
                      >
                        <Instagram className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                        @chaguacarsexpress
                      </a>
                      <motion.span
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-xs text-gray-400"
                      >
                        {post.likes} likes · {post.comments} comentarios
                      </motion.span>
                    </div>
                  </div>
                </motion.article>
              </ScrollReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal direction="up">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative bg-gradient-to-r from-blue-900 via-blue-700 to-yellow-600 rounded-3xl p-8 lg:p-12 text-white text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl" />
            
            <div className="relative z-10 flex flex-col items-center gap-6 max-w-2xl mx-auto">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-20 h-20 bg-yellow-500/20 backdrop-blur-sm rounded-2xl flex items-center justify-center"
              >
                <Instagram className="w-10 h-10 text-white" />
              </motion.div>
              
              <div>
                <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                  Síguenos en <span className="text-yellow-200">Instagram</span>
                </h3>
                <p className="text-blue-100 mb-8 text-lg max-w-md">
                  Contenido técnico diario: diagnósticos en vivo, reparaciones paso a paso, 
                  tips de mantenimiento y promociones exclusivas para seguidores.
                </p>
                
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold text-blue-900 bg-yellow-500 hover:bg-yellow-600 shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <Instagram className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    <span>@chaguacarsexpress</span>
                    <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href={tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold text-white bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30 rounded-lg hover:bg-yellow-500/30 transition-all duration-300"
                  >
                    <TikTokIcon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    <span>@chaguacars</span>
                  </a>
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold text-white bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30 rounded-lg hover:bg-yellow-500/30 transition-all duration-300"
                  >
                    <Youtube className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    <span>YouTube</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold text-white bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30 rounded-lg hover:bg-yellow-500/30 transition-all duration-300"
                  >
                    <MessageSquare className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    <span>Consulta por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}