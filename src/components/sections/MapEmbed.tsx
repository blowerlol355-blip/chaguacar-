"use client"

import { useState } from "react"
import { MapPin, Play } from "lucide-react"
import { business } from "@/lib/business"

/**
 * Mapa con carga diferida por clic.
 *
 * El iframe de Google Maps descarga cientos de kilobytes de scripts, tipografias
 * y mosaicos de terceros. Antes se cargaba solo con que la seccion entrara en
 * pantalla, aunque el visitante nunca mirara el mapa.
 *
 * Ahora se muestra primero una vista previa ligera, dibujada con CSS, y el
 * iframe real se monta unicamente cuando la persona pulsa "Ver mapa". Quien
 * solo quiere el telefono nunca paga ese costo.
 *
 * La direccion en texto y el enlace a Google Maps estan siempre en el HTML, asi
 * que Google la sigue leyendo aunque el mapa no se haya cargado.
 */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false)

  if (loaded) {
    return (
      <iframe
        src={business.maps.embedUrl}
        className="absolute inset-0 w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Ubicación de ${business.name} en ${business.address.locality}`}
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      className="group absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 text-white cursor-pointer"
      aria-label="Cargar el mapa interactivo de Google Maps"
    >
      {/* Retícula decorativa que insinúa un mapa, dibujada solo con CSS. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.25)_1px,transparent_1px)] bg-[size:32px_32px]"
      />

      <span className="relative z-10 w-14 h-14 rounded-2xl bg-yellow-500 flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
        <MapPin className="w-7 h-7 text-white" aria-hidden="true" />
      </span>

      <span className="relative z-10 text-center px-6">
        <span className="block font-semibold">{business.address.displayAddress}</span>
        <span className="mt-2 inline-flex items-center gap-2 text-sm text-yellow-300">
          <Play className="w-3.5 h-3.5" aria-hidden="true" />
          Ver mapa interactivo
        </span>
      </span>
    </button>
  )
}
