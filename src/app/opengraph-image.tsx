import { ImageResponse } from "next/og"
import { business } from "@/lib/business"

/**
 * Imagen de previsualizacion para WhatsApp, Facebook, X y LinkedIn.
 *
 * El archivo public/og-image.jpg que habia antes era en realidad un SVG con
 * extension .jpg. Ninguna de esas plataformas acepta SVG, asi que el enlace se
 * compartia sin imagen. Aqui se genera un PNG de verdad en tiempo de
 * compilacion, sin depender de librerias de imagen instaladas en la maquina.
 *
 * Next detecta este archivo por convencion y publica la etiqueta og:image solo.
 */

export const alt = `${business.name}, taller de cajas automáticas en ${business.address.locality}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0b1a3a 0%, #14306b 55%, #1e4390 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Franja amarilla de la marca */}
        <div
          style={{
            display: "flex",
            width: "120px",
            height: "10px",
            borderRadius: "999px",
            background: "#eab308",
            marginBottom: "40px",
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: "30px",
            letterSpacing: "6px",
            color: "#fde047",
            marginBottom: "18px",
          }}
        >
          CHAGUACARS EXPRESS
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "70px",
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: "950px",
          }}
        >
          Taller de cajas automáticas en Caracas
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "32px",
            color: "#cbd5e1",
            marginTop: "28px",
            maxWidth: "900px",
          }}
        >
          Diagnóstico, reparación y reemplazo de transmisiones automáticas
        </div>

        <div
          style={{
            display: "flex",
            gap: "40px",
            marginTop: "50px",
            fontSize: "28px",
            color: "#fde047",
          }}
        >
          <div style={{ display: "flex" }}>El Marqués, Caracas</div>
          <div style={{ display: "flex", color: "#94a3b8" }}>•</div>
          <div style={{ display: "flex" }}>{business.phones.primaryDisplay}</div>
          <div style={{ display: "flex", color: "#94a3b8" }}>•</div>
          <div style={{ display: "flex" }}>Garantía 12 meses</div>
        </div>
      </div>
    ),
    size
  )
}
