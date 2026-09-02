import React from "react"
import { Settings } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Envoltorios puramente visuales.
 *
 * A proposito NO llevan "use client": toda su animacion vive en CSS, asi que
 * se renderizan en el servidor y no envian ni una linea de JavaScript al
 * navegador. Antes cada uno arrastraba framer-motion.
 */

interface StaggerContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Segundos entre la entrada de un hijo y el siguiente. */
  stagger?: number
  /** Segundos de espera antes de que entre el primer hijo. */
  delayChildren?: number
  once?: boolean
}

/**
 * Reparte la entrada de sus hijos en cascada.
 *
 * No clona ni modifica a sus hijos: publica el paso y el retraso inicial como
 * variables CSS, y una regla con :nth-child en globals.css le asigna a cada uno
 * su turno. Gracias a eso el contenedor no necesita ejecutarse en el navegador.
 */
export function StaggerContainer({
  children,
  stagger = 0.1,
  delayChildren = 0.1,
  className,
  once: _once,
  style,
  ...props
}: StaggerContainerProps) {
  return (
    <div
      data-stagger=""
      className={cn(className)}
      style={
        {
          ...style,
          "--stagger-step": `${Math.round(stagger * 1000)}ms`,
          "--stagger-start": `${Math.round(delayChildren * 1000)}ms`,
        } as React.CSSProperties
      }
      {...props}
    >
      {children}
    </div>
  )
}

/** Halo pulsante alrededor del contenido. */
export function PulseGlow({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("animate-pulse-glow rounded-lg", className)} {...props}>
      {children}
    </div>
  )
}

/** Engranaje decorativo que gira despacio de fondo. */
export function RotatingGear({
  className,
  size = 64,
}: {
  className?: string
  size?: number
}) {
  return (
    <Settings
      aria-hidden="true"
      className={cn("animate-spin-slow", className)}
      style={{ width: size, height: size }}
    />
  )
}

/** Sacude el icono al pasar el cursor. Se dispara con :hover, sin JavaScript. */
export function WrenchTighten({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("inline-flex hover-wrench", className)}>{children}</div>
  )
}
