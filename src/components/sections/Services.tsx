"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollReveal, StaggerContainer, StaggerItem, RotatingGear } from "@/components/animations"
import { Settings, Wrench, Truck, CheckCircle, Search, RotateCcw, Truck as TruckIcon, Award, Shield, Zap, Cpu, HardDrive } from "lucide-react"
import { cn } from "@/lib/utils"

const mainServices = [
  {
    icon: Search,
    title: "Diagnóstico Computarizado",
    desc: "Escaneo electrónico completo de la transmisión con equipo de última generación. Identificamos fallas exactas sin desarmar innecesariamente.",
    features: [
      "Lectura de códigos de falla TCM/PCM",
      "Análisis de datos en tiempo real",
      "Prueba de solenoides y sensores",
      "Informe detallado escrito",
      "Sin costo si realizas la reparación"
    ],
    gradient: "from-blue-900 to-blue-700",
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    color: "text-blue-900",
    highlight: "Gratis con reparación",
  },
  {
    icon: Wrench,
    title: "Reparación Especializada",
    desc: "Reparamos tu transmisión automática con repuestos OEM y técnicas certificadas. Desde cambio de kit de reparación hasta reconstrucción completa.",
    features: [
      "Kit de reparación (sellos, discos, bandejas)",
      "Cuerpo de válvulas (solenoides, sensores)",
      "Convertidor de torque",
      "Eje de entrada/salida y planetarios",
      "Reprogramación TCM post-reparación"
    ],
    gradient: "from-yellow-600 to-yellow-700",
    bg: "bg-yellow-50",
    iconBg: "bg-yellow-100",
    color: "text-yellow-700",
    highlight: "Garantía 12 meses / 20.000 km",
  },
  {
    icon: RotateCcw,
    title: "Reemplazo de Transmisión",
    desc: "Cuando la reparación no es viable, instalamos transmisiones remanufacturadas o nuevas con certificación de calidad. Entrega llave en mano.",
    features: [
      "Transmisiones remanufacturadas grado A",
      "Nuevas de fábrica (según disponibilidad)",
      "Instalación completa con fluidos nuevos",
      "Programación y adaptación TCM",
      "Prueba en ruta antes de entregar"
    ],
    gradient: "from-blue-700 to-blue-900",
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    color: "text-blue-700",
    highlight: "Entrega 24-48 hrs",
  },
]

const additionalServices = [
  { icon: Cpu, title: "Reprogramación TCM/PCM", desc: "Actualización de software y adaptación de parámetros de cambio", gradient: "from-blue-900 to-blue-700" },
  { icon: HardDrive, title: "Mantenimiento Preventivo", desc: "Cambio de fluido ATF, filtro y limpieza de cárter cada 40-60k km", gradient: "from-yellow-600 to-yellow-700" },
]

const brands = [
  "Chevrolet", "Toyota", "Ford", "Jeep", "Dodge", 
  "Mitsubishi", "Mazda", "Nissan", "Volkswagen", "Hyundai", 
  "Honda", "Citroën", "Kia", "Peugeot"
]

const processSteps = [
  { step: "01", title: "Diagnóstico", desc: "Escaneo completo y prueba en ruta", icon: Search },
  { step: "02", title: "Presupuesto", desc: "Detallado por escrito, sin sorpresas", icon: Award },
  { step: "03", title: "Reparación", desc: "Técnicos certificados, repuestos OEM", icon: Wrench },
  { step: "04", title: "Pruebas", desc: "Adaptación TCM + prueba en ruta", icon: CheckCircle },
  { step: "05", title: "Entrega", desc: "Garantía escrita + recomendaciones", icon: Shield },
]

export function Services() {
  return (
    <section id="servicios" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-transparent to-yellow-600/20" />
      <RotatingGear className="absolute top-8 left-[6%] w-32 h-32 text-white/5 hidden lg:block" />
      <RotatingGear className="absolute bottom-8 right-[6%] w-48 h-48 text-yellow-600/5 hidden lg:block" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-900 text-sm font-medium border border-blue-200 mb-4"
          >
            <Settings className="w-4 h-4" />
            Nuestros servicios especializados
          </motion.span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
            Soluciones integrales para tu <span className="bg-gradient-to-r from-blue-400 via-yellow-400 to-blue-300 bg-clip-text text-transparent">transmisión automática</span>
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Diagnóstico preciso, reparación certificada y reemplazo garantizado para todas las marcas
          </p>
        </ScrollReveal>

        <StaggerContainer stagger={0.1} delayChildren={0.1} className="grid md:grid-cols-3 gap-6 mb-16">
          {mainServices.map((service, index) => (
            <StaggerItem key={service.title} delay={index * 0.05}>
              <ScrollReveal direction="up" delay={index * 0.1}>
                <Card className={cn("h-full group relative overflow-hidden", service.bg)}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-transparent via-white to-transparent rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" 
                    style={{ background: `linear-gradient(135deg, transparent, ${service.gradient.replace("from-", "").replace("to-", "")}20)` }} />
                  
                  <CardHeader className="relative z-10">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0", service.iconBg)}>
                        <service.icon className={cn("w-7 h-7", service.color)} />
                      </div>
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-500/90 backdrop-blur-sm text-blue-900 text-right">
                        {service.highlight}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <p className="text-gray-600 mb-4">{service.desc}</p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, i) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                          className="flex items-center gap-2 text-sm text-gray-600 group-hover:text-gray-900 transition-colors"
                        >
                          <CheckCircle className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </ScrollReveal>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal direction="up" className="mb-16">
          <h3 className="text-3xl lg:text-4xl font-bold text-center text-white mb-10">
            Servicios complementarios
          </h3>
          <StaggerContainer stagger={0.1} delayChildren={0.1} className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {additionalServices.map((service, index) => (
              <StaggerItem key={service.title} delay={index * 0.05}>
                <Card className="h-full group relative overflow-hidden bg-card hover:bg-muted transition-all duration-300 border border-border hover:border-yellow-200 hover:shadow-lg">
                  <CardContent className="relative z-10 p-6">
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br", service.gradient)}>
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">{service.title}</h4>
                    <p className="text-sm text-gray-600">{service.desc}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </ScrollReveal>

        <ScrollReveal direction="up" className="mb-16">
          <div className="bg-gradient-to-r from-blue-900 via-blue-700 to-yellow-600 rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h3 className="text-3xl lg:text-4xl font-bold text-center mb-10">
                Marcas que <span className="text-yellow-300">atendemos</span>
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {brands.map((brand, index) => (
                  <motion.span
                    key={brand}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
                    className="px-5 py-2 bg-yellow-500/10 backdrop-blur-sm border border-yellow-500/20 rounded-full text-sm font-medium hover:bg-yellow-500/20 hover:border-yellow-500/40 transition-all duration-300 cursor-default"
                  >
                    {brand}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up">
          <div className="bg-card rounded-3xl p-8 lg:p-12 border border-border shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-transparent to-yellow-50" />
            <div className="relative z-10">
              <h3 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-12">
                Nuestro <span className="bg-gradient-to-r from-blue-900 to-yellow-600 bg-clip-text text-transparent">proceso</span> en 5 pasos
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {processSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.1 }}
                    className="relative text-center group"
                  >
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-900 to-yellow-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="mb-2">
                      <span className="text-2xl font-bold bg-gradient-to-r from-blue-900 to-yellow-600 bg-clip-text text-transparent">{step.step}</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">{step.title}</h4>
                    <p className="text-sm text-gray-500">{step.desc}</p>
                    
                    {index < processSteps.length - 1 && (
                      <div className="absolute top-8 right-0 w-full lg:w-[calc(50%+1.5rem)] h-0.5 bg-gradient-to-r from-blue-900 to-yellow-600 hidden lg:block" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}