"use client"

import React from "react"
import { cn } from "@/lib/utils"

/**
 * Motor de revelado al hacer scroll, sin framer-motion.
 *
 * Un solo IntersectionObserver atiende a todos los elementos de la pagina, en
 * vez de crear uno por componente. Cuando un elemento entra en pantalla se le
 * agrega la clase .is-visible y se deja de observar, porque la animacion se
 * ejecuta una sola vez.
 *
 * La animacion en si vive en globals.css. Aqui solo se decide *cuando*.
 */

let sharedObserver: IntersectionObserver | null = null

function getSharedObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === "undefined") return null
  if (sharedObserver) return sharedObserver

  sharedObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("is-visible")
        observer.unobserve(entry.target)
      }
    },
    // El margen negativo abajo hace que el elemento se revele cuando ya entro
    // de verdad en pantalla, no apenas asoma el primer pixel.
    { rootMargin: "0px 0px -50px 0px", threshold: 0.01 }
  )

  return sharedObserver
}

export function useReveal<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)

  React.useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = getSharedObserver()

    // Navegador sin IntersectionObserver: se muestra el contenido de inmediato.
    if (!observer) {
      element.classList.add("is-visible")
      return
    }

    observer.observe(element)
    return () => observer.unobserve(element)
  }, [])

  return ref
}

export type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "item"
  | "scale"
  | "drive"

export interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Direccion desde la que entra el elemento. */
  reveal?: RevealDirection
  /** Retraso en segundos, para conservar la API que ya usaban las secciones. */
  delay?: number
  /** Se conserva por compatibilidad. El revelado siempre ocurre una sola vez. */
  once?: boolean
  as?: React.ElementType
}

export function Reveal({
  reveal = "up",
  delay = 0,
  once: _once,
  as = "div",
  className,
  style,
  children,
  ...props
}: RevealProps) {
  const ref = useReveal<HTMLElement>()
  const Tag = as as React.ElementType

  // Solo se fija el retraso en linea cuando de verdad hay uno. Si se escribiera
  // "0ms" siempre, ese valor le ganaria a la cascada que StaggerContainer
  // reparte por CSS y todos los elementos entrarian a la vez.
  const delayStyle =
    delay > 0 ? { "--reveal-delay": `${Math.round(delay * 1000)}ms` } : null

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement>}
      data-reveal={reveal}
      className={cn(className)}
      style={{ ...style, ...delayStyle } as React.CSSProperties}
      {...props}
    >
      {children}
    </Tag>
  )
}
