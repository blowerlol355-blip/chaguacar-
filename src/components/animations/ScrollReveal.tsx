"use client"

import React from "react"
import { Reveal, RevealProps } from "./reveal"
import { cn } from "@/lib/utils"

/**
 * Primitivas que SI necesitan JavaScript, porque tienen que detectar cuando el
 * elemento entra en pantalla. Son las unicas de esta carpeta marcadas como
 * componentes de cliente.
 *
 * Reciben su contenido por `children`. Cuando una seccion de servidor los usa,
 * ese contenido se sigue renderizando en el servidor: al navegador solo baja el
 * codigo del envoltorio, no el de todo lo que envuelve.
 */

interface ScrollRevealProps extends Omit<RevealProps, "reveal"> {
  direction?: "up" | "down" | "left" | "right"
}

/** Aparece desplazandose desde la direccion indicada. */
export function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  className,
  once = true,
  ...props
}: ScrollRevealProps) {
  return (
    <Reveal
      reveal={direction}
      delay={delay}
      once={once}
      className={cn(className)}
      {...props}
    >
      {children}
    </Reveal>
  )
}

/** Elemento de una cascada: entra desde abajo con un desplazamiento corto. */
export function StaggerItem({
  children,
  delay = 0,
  className,
  ...props
}: Omit<RevealProps, "reveal">) {
  return (
    <Reveal reveal="item" delay={delay} className={cn(className)} {...props}>
      {children}
    </Reveal>
  )
}

/** Entrada lateral con ligera rotacion, como un carro entrando al taller. */
export function DriveInReveal({
  children,
  delay = 0,
  className,
  once = true,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  once?: boolean
}) {
  return (
    <Reveal reveal="drive" delay={delay} once={once} className={cn(className)}>
      {children}
    </Reveal>
  )
}
