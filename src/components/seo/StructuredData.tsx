/**
 * Datos estructurados (JSON-LD) para busqueda local.
 *
 * Es un Server Component: no lleva "use client" y no suma ni un byte de
 * JavaScript al navegador. El JSON viaja dentro del HTML inicial.
 *
 * Google usa el tipo AutoRepair para entender que esto es un taller mecanico
 * con direccion, horario y telefono, que es el requisito para competir en
 * busquedas como "taller de cajas automaticas en Caracas".
 *
 * NOTA DELIBERADA: no se incluye aggregateRating ni reviews. Inventar
 * calificaciones viola las politicas de Google y expone el sitio a una
 * penalizacion manual. Las resenas reales van en el Perfil de Empresa de Google.
 */

import { SITE_URL, business, areasServed } from "@/lib/business"
import { faqs } from "@/lib/faq"

const services = [
  {
    name: "Diagnóstico computarizado de transmisión automática",
    description:
      "Escaneo electrónico del módulo TCM y PCM con equipo OEM para identificar la falla exacta sin desarmar la caja automática. Sin costo.",
  },
  {
    name: "Reparación de cajas automáticas",
    description:
      "Reparación de transmisiones automáticas con repuestos OEM, desde kit de reparación hasta reconstrucción completa, con garantía escrita.",
  },
  {
    name: "Reemplazo de transmisión automática",
    description:
      "Instalación de transmisiones remanufacturadas o nuevas certificadas cuando la reparación no es viable. Entrega llave en mano.",
  },
  {
    name: "Cambio de fluido ATF y mantenimiento preventivo",
    description:
      "Cambio de fluido ATF sintético, filtro y limpieza de cárter cada 40.000 a 60.000 kilómetros según especificación del fabricante.",
  },
  {
    name: "Reparación de cuerpo de válvulas y solenoides",
    description:
      "Diagnóstico y reparación del cuerpo de válvulas, solenoides de control y convertidor de torque de la transmisión automática.",
  },
  {
    name: "Reprogramación de módulo TCM y PCM",
    description:
      "Actualización de software y adaptación de los parámetros de cambio del módulo de transmisión tras la reparación.",
  },
]

const businessSchema = {
  "@type": ["AutoRepair", "LocalBusiness"],
  "@id": `${SITE_URL}/#taller`,
  name: business.name,
  legalName: business.legalName,
  slogan: business.slogan,
  description: business.description,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  // Fotos reales del taller. Google prefiere imagenes autenticas del negocio
  // antes que un banner de marketing.
  image: [
    `${SITE_URL}/trabajos/chevrolet-malibu.jpg`,
    `${SITE_URL}/trabajos/valvula-solenoides.jpg`,
    `${SITE_URL}/trabajos/toyota-land-cruiser.jpg`,
    `${SITE_URL}/logo.png`,
  ],
  telephone: business.phones.primary,
  email: business.email,
  priceRange: "$$",
  currenciesAccepted: "VES, USD",
  paymentAccepted: "Efectivo, Transferencia, Pago móvil",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    addressCountry: business.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.geo.latitude,
    longitude: business.geo.longitude,
  },
  hasMap: business.maps.url,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: business.hours.days,
      opens: business.hours.opens,
      closes: business.hours.closes,
    },
  ],
  areaServed: areasServed.map((area) => ({
    "@type": "City",
    name: area,
  })),
  sameAs: [
    business.social.instagram,
    business.social.tiktok,
    business.social.youtube,
  ],
  knowsAbout: [
    "Transmisiones automáticas",
    "Cajas automáticas",
    "Convertidor de torque",
    "Cuerpo de válvulas",
    "Fluido ATF",
    "Módulo TCM",
    "Reconstrucción de transmisión",
  ],
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.name,
      description: service.description,
      areaServed: { "@type": "City", name: "Caracas" },
      provider: { "@id": `${SITE_URL}/#taller` },
    },
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de transmisiones automáticas en Caracas",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description,
      },
    })),
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: business.phones.primary,
      contactType: "customer service",
      areaServed: "VE",
      availableLanguage: ["Spanish"],
    },
    {
      "@type": "ContactPoint",
      telephone: business.phones.secondary,
      contactType: "sales",
      areaServed: "VE",
      availableLanguage: ["Spanish"],
    },
  ],
}

const websiteSchema = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: business.name,
  description: business.description,
  inLanguage: "es-VE",
  publisher: { "@id": `${SITE_URL}/#taller` },
}

const faqSchema = {
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  inLanguage: "es-VE",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
}

const graph = {
  "@context": "https://schema.org",
  "@graph": [businessSchema, websiteSchema, faqSchema],
}

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // El contenido es estatico y generado por nosotros, no viene de entrada
      // de usuario. Se escapa "<" para cerrar la via de inyeccion de etiquetas.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\u003c"),
      }}
    />
  )
}
