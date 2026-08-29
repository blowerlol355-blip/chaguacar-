import type { Metadata, Viewport } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Chaguacars Express | Especialistas en Transmisiones Automáticas - Caracas",
    template: "%s | Chaguacars Express",
  },
  description: "Taller líder en diagnóstico, reparación y reemplazo de transmisiones automáticas. 26.1K+ seguidores en Instagram. Técnicos certificados ATRA, repuestos OEM, garantía 12 meses. Caracas, Venezuela.",
  keywords: [
    "transmisiones automáticas",
    "reparación cajas automáticas",
    "diagnóstico transmisión",
    "reemplazo transmisión",
    "mantenimiento preventivo ATF",
    "convertidor de torque",
    "cuerpo de válvulas",
    "Chaguacars Express",
    "Caracas",
    "Venezuela",
  ],
  authors: [{ name: "Chaguacars Express" }],
  creator: "Chaguacars Express",
  publisher: "Chaguacars Express",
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
    url: "https://chaguacarsexpress.com",
    siteName: "Chaguacars Express",
    title: "Chaguacars Express | Especialistas en Transmisiones Automáticas",
    description: "Diagnóstico, reparación y reemplazo de transmisiones automáticas. Técnicos certificados, repuestos OEM, garantía escrita. Caracas, Venezuela.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Chaguacars Express - Transmisiones Automáticas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chaguacars Express | Transmisiones Automáticas",
    description: "Especialistas en diagnóstico, reparación y reemplazo de cajas automáticas. Caracas, Venezuela.",
    images: ["/og-image.jpg"],
    creator: "@chaguacarsexpress",
  },
  verification: {
    google: "google-site-verification-code",
  },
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
    <html lang="es" className={`${inter.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://wa.me" />
        <link rel="dns-prefetch" href="https://instagram.com" />
        <link rel="dns-prefetch" href="https://maps.google.com" />
        <meta name="geo.region" content="VE" />
        <meta name="geo.placename" content="Caracas" />
        <meta name="geo.position" content="10.4806;-66.9036" />
        <meta name="ICBM" content="10.4806, -66.9036" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        {children}
      </body>
    </html>
  )
}