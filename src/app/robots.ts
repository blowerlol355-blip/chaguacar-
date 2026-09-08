import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/business"

export const dynamic = "force-static"

/**
 * Archivo robots. Next lo sirve en /robots.txt.
 *
 * Permite el rastreo completo y le indica a Google donde esta el mapa del sitio.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
