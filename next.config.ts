import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    webpackBuildWorker: true,
    // Los iconos de lucide-react se importan de a uno en vez de arrastrar el
    // paquete completo en cada componente que usa alguno.
    optimizePackageImports: ["lucide-react"],
  },
  allowedDevOrigins: ['192.168.1.159', 'localhost'],

  images: {
    // AVIF primero y WebP como respaldo. Sobre las fotos del taller esto
    // recorta el peso de cada imagen a una fraccion del JPEG original,
    // sin tocar los archivos fuente.
    formats: ["image/avif", "image/webp"],
    // Un ano de cache para las imagenes ya optimizadas.
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "**.google.com",
      },
      {
        protocol: "https",
        hostname: "maps.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "maps.gstatic.com",
      },
    ],
  },
};

export default nextConfig;