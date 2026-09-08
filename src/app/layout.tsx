import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { StructuredData } from "@/components/seo/StructuredData"
import { SITE_URL, business } from "@/lib/business"

// Una sola familia tipografica. Geist Mono se cargaba antes y no se usaba en
// ninguna parte de la interfaz: eran bytes y una peticion de fuente regalados.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  // Sin metadataBase, las rutas relativas de Open Graph no resuelven y la
  // imagen de previsualizacion sale rota al compartir en WhatsApp o Facebook.
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    // El titulo abre con la frase exacta que la gente busca y cierra con la
    // marca. Bajo 60 caracteres para que Google no lo recorte.
    default: "Taller de Cajas Automáticas en Caracas | Chaguacars Express",
    template: "%s | Chaguacars Express",
  },
  description:
    "Reparación y diagnóstico de cajas automáticas en Caracas. Técnicos certificados ATRA, repuestos OEM y garantía escrita de 12 meses. Diagnóstico computarizado gratis en El Marqués.",
  keywords: [
    "taller de cajas automáticas en Caracas",
    "reparación de cajas automáticas Caracas",
    "transmisiones automáticas Caracas",
    "taller de transmisiones automáticas Venezuela",
    "diagnóstico de transmisión automática Caracas",
    "cambio de aceite de caja automática Caracas",
    "reparación de caja automática El Marqués",
    "convertidor de torque",
    "cuerpo de válvulas",
    "fluido ATF",
    "Chaguacars Express",
  ],
  category: "Taller mecánico especializado en transmisiones automáticas",
  applicationName: business.name,
  authors: [{ name: business.name, url: SITE_URL }],
  creator: business.name,
  publisher: business.name,
  formatDetection: {
    telephone: true,
    address: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_VE",
    url: SITE_URL,
    siteName: business.name,
    title: "Taller de Cajas Automáticas en Caracas | Chaguacars Express",
    description:
      "Diagnóstico, reparación y reemplazo de cajas automáticas en Caracas. Repuestos OEM, garantía escrita de 12 meses y diagnóstico computarizado gratis.",
    // La imagen no se declara aqui a proposito: la genera
    // src/app/opengraph-image.tsx y Next inserta la etiqueta por convencion.
    // El archivo public/og-image.jpg que se usaba antes era un SVG renombrado
    // a .jpg, formato que ninguna red social acepta, asi que los enlaces se
    // compartian sin imagen.
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Chaguacars Express — Taller de cajas automáticas en Caracas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taller de Cajas Automáticas en Caracas | Chaguacars Express",
    description:
      "Diagnóstico, reparación y reemplazo de transmisiones automáticas en Caracas. Garantía escrita de 12 meses.",
    creator: "@chaguacarsexpress",
    images: ["/og-image.jpg"],
  },
  // La verificacion de Google se activa cuando reclames la propiedad en Search
  // Console: pega ahi el codigo real. Antes habia un texto de relleno
  // ("google-site-verification-code") que generaba una etiqueta invalida.
  // verification: { google: "TU_CODIGO_REAL_DE_SEARCH_CONSOLE" },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-VE" className={`${inter.variable} h-full antialiased`}>
      <head>
        {/*
          Los preconnect a fonts.googleapis.com y fonts.gstatic.com se
          eliminaron: next/font descarga la fuente en build y la sirve desde
          este mismo dominio, asi que abrian dos conexiones a servidores que el
          navegador nunca visita.
        */}
        <link rel="dns-prefetch" href="https://wa.me" />
        <link rel="dns-prefetch" href="https://www.google.com" />
        <meta name="geo.region" content="VE-A" />
        <meta name="geo.placename" content="Caracas" />
        <meta
          name="geo.position"
          content={`${business.geo.latitude};${business.geo.longitude}`}
        />
        <meta
          name="ICBM"
          content={`${business.geo.latitude}, ${business.geo.longitude}`}
        />
        <StructuredData />
        {/*
          Marca el documento como "con JavaScript activo". Las animaciones de
          revelado solo ocultan contenido cuando esta clase existe, asi que si
          el JavaScript falla la pagina se ve completa igual. Va en el head
          para que se ejecute antes del primer pintado y no haya parpadeo.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        {children}
      </body>
    </html>
  )
}
