import NextImage from "next/image"
import { Button } from "@/components/ui/button"
import { ScrollReveal, PulseGlow, RotatingGear } from "@/components/animations"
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
          {/*
            ATENCIÓN AL MODIFICAR ESTE BLOQUE.

            Nada de lo que está sobre la primera pantalla se oculta esperando al
            JavaScript. Antes el título y los botones vivían dentro de envoltorios
            que arrancaban en opacidad 0 y solo aparecían al hidratarse la página.
            En un teléfono lento eso significaba segundos de pantalla vacía, y
            Google mide exactamente ese retraso al puntuar la velocidad del sitio.

            Ahora el texto se pinta con el primer HTML. Las animaciones de entrada
            son de CSS puro con un retraso escalonado, así que se ven igual pero
            no dependen de que baje ni una línea de JavaScript.
          */}
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 text-yellow-800 text-sm font-medium border border-yellow-200 animate-scale-in">
                <Sparkles className="w-4 h-4" />
                ¡Nuevo! Diagnóstico computarizado sin costo
              </div>
            </div>

            <div>
              <div>
                {/*
                  El H1 es la señal de relevancia más fuerte de la página. Antes
                  decía solo "Especialistas en transmisiones automáticas", que no
                  coincide con lo que la gente escribe en Google. Ahora contiene
                  la frase de búsqueda completa: cajas automáticas + Caracas.

                  Se pinta sin animación de opacidad: suele ser el elemento más
                  grande de la pantalla, y por tanto el que Google cronometra.
                */}
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                  Especialistas en <span className="bg-gradient-to-r from-blue-400 via-yellow-400 to-blue-300 bg-clip-text text-transparent">cajas automáticas</span> en Caracas
                </h1>
              </div>

              <div>
                <p className="mt-6 text-lg lg:text-xl text-gray-300 max-w-xl leading-relaxed">
                  Diagnóstico, reparación y reemplazo de transmisiones automáticas
                  para todas las marcas, en El Marqués. Más de 10 años devolviendo
                  la potencia a tu vehículo.
                </p>
              </div>

              <div className="animate-slide-up" style={{ animationDelay: "150ms" }}>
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
              </div>

              <div className="animate-slide-up" style={{ animationDelay: "300ms" }}>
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
              </div>
            </div>
          </div>

          <div className="relative">
            {/*
              Esta imagen suele ser el elemento más grande de la primera
              pantalla, así que es la que Google cronometra. Antes estaba dentro
              de un envoltorio que la mantenía invisible hasta que el navegador
              ejecutaba el JavaScript. Ahora se pinta con el HTML inicial.
            */}
            <div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-900/20 to-yellow-600/20 rounded-3xl blur-2xl" />
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border bg-card">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <NextImage
                      src="/trabajos/chevrolet-malibu.jpg"
                      alt="Reparación de caja automática de un Chevrolet Malibu en el taller Chaguacars Express, El Marqués, Caracas"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                      priority
                      // Le dice al navegador que baje esta imagen antes que
                      // cualquier otra cosa que no bloquee el renderizado.
                      fetchPriority="high"
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-blue-950/70 to-transparent" />
                  </div>

                  <div className="grid grid-cols-3 gap-1 p-4 bg-muted">
                    {trustBadges.map((badge, index) => (
                      <div
                        key={badge.text}
                        // El retraso escalonado ahora viaja como variable CSS,
                        // sin necesidad de una libreria de animacion.
                        style={{ animationDelay: `${500 + index * 100}ms` }}
                        className="flex items-center gap-2 p-2 bg-card rounded-lg shadow-sm group animate-slide-up"
                      >
                        <badge.icon className="w-4 h-4 text-yellow-600" />
                        <span className="text-xs text-gray-600">{badge.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-8 lg:-bottom-12 lg:-right-12 animate-float">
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
            </div>
          </div>
        </div>

        <ScrollReveal direction="up" delay={0.8} className="mt-16">
          <div className="overflow-hidden">
            <div className="flex animate-marquee gap-8 whitespace-nowrap px-4">
              {brands.flatMap((brand, i) => [
                <span
                  key={`${brand}-${i}-1`}
                  className="px-6 py-2 bg-card/80 backdrop-blur-sm border border-border rounded-full text-sm font-medium text-blue-900 shadow-sm"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {brand}
                </span>,
                <span
                  key={`${brand}-${i}-2`}
                  className="px-6 py-2 bg-card/80 backdrop-blur-sm border border-border rounded-full text-sm font-medium text-blue-900 shadow-sm"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {brand}
                </span>
              ])}
              {brands.flatMap((brand, i) => [
                <span
                  key={`${brand}-${i}-3`}
                  className="px-6 py-2 bg-card/80 backdrop-blur-sm border border-border rounded-full text-sm font-medium text-blue-900 shadow-sm"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {brand}
                </span>,
                <span
                  key={`${brand}-${i}-4`}
                  className="px-6 py-2 bg-card/80 backdrop-blur-sm border border-border rounded-full text-sm font-medium text-blue-900 shadow-sm"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {brand}
                </span>
              ])}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={1}>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 animate-float">
            <span className="text-xs uppercase tracking-widest">Scroll para ver nuestros servicios</span>
            <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}