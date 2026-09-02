// Necesitan JavaScript (detectan la entrada en pantalla).
export { Reveal, useReveal } from "./reveal"
export type { RevealProps, RevealDirection } from "./reveal"
export { ScrollReveal, StaggerItem, DriveInReveal } from "./ScrollReveal"

// Solo CSS: se renderizan en el servidor.
export {
  StaggerContainer,
  PulseGlow,
  RotatingGear,
  WrenchTighten,
} from "./static"
