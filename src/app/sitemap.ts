import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/business"

export const dynamic = "force-static"

/**
 * Mapa del sitio. Next lo sirve en /sitemap.xml.
 *
 * Hoy el sitio es una sola pagina, asi que solo hay una entrada. Cuando se
 * agreguen paginas por servicio (por ejemplo /reparacion-cajas-automaticas-caracas)
 * se anaden aqui y Google las descubre sin esperar a rastrear enlaces.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ]
}
