import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // --- GitHub Pages: exportacion estatica ---
  // Genera HTML/CSS/JS puros que cualquier servidor de archivos puede servir.
  output: "export",
  // La carpeta de salida se llama "dist" para no confundirla con ".next".
  distDir: "dist",

  experimental: {
    webpackBuildWorker: true,
    // Los iconos de lucide-react se importan de a uno en vez de arrastrar el
    // paquete completo en cada componente que usa alguno.
    optimizePackageImports: ["lucide-react"],
  },
  allowedDevOrigins: ['192.168.1.159', 'localhost'],

  images: {
    // La optimizacion de imagenes del servidor no existe en un hosting estatico.
    // Con unoptimized: true, next/image renderiza un <img> normal sin pasar
    // por /_next/image.
    unoptimized: true,
  },
};

export default nextConfig;