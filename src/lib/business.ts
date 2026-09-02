/**
 * Fuente unica de verdad para los datos del negocio (NAP: Name, Address, Phone).
 *
 * IMPORTANTE PARA SEO LOCAL: estos datos deben coincidir EXACTAMENTE, caracter por
 * caracter, con los del Perfil de Empresa de Google, Instagram y cualquier directorio
 * donde aparezca el taller. Google usa esa coincidencia para confiar en la ficha.
 */

export const SITE_URL = "https://chaguacarsexpress.com"

export const business = {
  name: "Chaguacars Express",
  legalName: "Chaguacars Express",
  slogan: "Especialistas en transmisiones y cajas automaticas en Caracas",
  description:
    "Taller especializado en diagnostico, reparacion y reemplazo de cajas automaticas y transmisiones automaticas en Caracas. Tecnicos certificados ATRA, repuestos OEM y garantia escrita de 12 meses.",

  // Direccion (NAP)
  address: {
    street: "Av. Romulo Gallegos, Edificio Toledo, PB, Urb. El Marques",
    displayAddress:
      "Urb. El Marques, Av. Romulo Gallegos, Edificio Toledo, PB, Caracas",
    locality: "Caracas",
    region: "Distrito Capital",
    country: "VE",
  },

  /**
   * TODO VERIFICAR: coordenadas aproximadas de El Marques, Caracas.
   * Sustituyelas por el pin exacto de tu Perfil de Empresa de Google
   * (abre la ficha en Google Maps, clic derecho sobre el pin, copiar coordenadas).
   * Un pin equivocado te saca del radio de busqueda "cerca de mi".
   */
  geo: {
    latitude: 10.4931,
    longitude: -66.828,
  },

  // Telefonos en formato internacional E.164 (lo que exige schema.org)
  phones: {
    primary: "+584142435537",
    secondary: "+584241843230",
    primaryDisplay: "0414-2435537",
    secondaryDisplay: "0424-1843230",
  },

  email: "servicios@chaguacars.com",

  hours: {
    display: "Lunes a Sabado: 8:00 - 17:00 | Domingo: Cerrado",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "17:00",
  },

  social: {
    instagram: "https://instagram.com/chaguacarsexpress",
    instagramHandle: "@chaguacarsexpress",
    tiktok: "https://www.tiktok.com/@chaguacars",
    youtube: "https://www.youtube.com/@servicioschaguacarsexpress3727",
  },

  maps: {
    url: "https://maps.google.com/?q=Urb.+El+Marqu%C3%A9s,+Av.+R%C3%B3mulo+Gallegos,+Edificio+Toledo,+PB,+Caracas,+Venezuela",
    embedUrl:
      "https://www.google.com/maps?q=Urb.+El+Marqu%C3%A9s,+Av.+R%C3%B3mulo+Gallegos,+Edificio+Toledo,+PB,+Caracas,+Venezuela&output=embed",
  },
} as const

const DEFAULT_WHATSAPP_MESSAGE =
  "Hola, necesito informacion sobre reparacion de cajas automaticas"

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  const number = business.phones.primary.replace("+", "")
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const telUrl = {
  primary: `tel:${business.phones.primary}`,
  secondary: `tel:${business.phones.secondary}`,
}

/** Zonas donde el taller quiere aparecer en busquedas locales. */
export const areasServed = [
  "Caracas",
  "El Marques",
  "Petare",
  "Los Dos Caminos",
  "Chacao",
  "Altamira",
  "La Urbina",
  "Boleita",
  "Municipio Sucre",
  "Distrito Capital",
  "Miranda",
] as const
