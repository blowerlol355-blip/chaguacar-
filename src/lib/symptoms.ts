/**
 * Señales de falla de una caja automática.
 *
 * Por qué existe esta sección: la gente casi nunca busca "reparación de
 * transmisión automática". Busca lo que le está pasando al carro, con sus
 * propias palabras: "mi carro no cambia de velocidad", "la caja patina",
 * "no me entra la reversa". Son búsquedas de intención altísima, porque quien
 * las escribe tiene el problema encima y necesita un taller hoy.
 *
 * Cada entrada empieza por el síntoma tal como lo describiría el conductor, no
 * como lo diría un mecánico. La causa se explica en términos de posibilidad,
 * nunca como un diagnóstico cerrado: eso solo se sabe con el escáner conectado.
 */

export interface Symptom {
  /** El síntoma tal como lo describe el conductor. */
  title: string
  /** Cómo se manifiesta, con las palabras que la gente usa al buscar. */
  description: string
  /** Qué suele haber detrás. Siempre en condicional. */
  cause: string
  /** Cuánta prisa corre. Define el color del distintivo. */
  urgency: "alta" | "media"
}

export const symptoms: Symptom[] = [
  {
    title: "El cambio entra golpeado o con tirones",
    description:
      "Sientes un golpe seco al pasar de una velocidad a otra, o el carro pega un tirón cuando la caja cambia sola.",
    cause:
      "Suele venir del cuerpo de válvulas o de la presión del fluido. Atendido a tiempo casi siempre se resuelve sin abrir la transmisión completa.",
    urgency: "media",
  },
  {
    title: "El motor sube de vueltas pero el carro no acelera",
    description:
      "Pisas el acelerador, el motor ruge y las revoluciones suben, pero el vehículo no avanza como debería. Es lo que se conoce como caja que patina.",
    cause:
      "Indica que los discos de embrague ya no agarran, o que el convertidor de torque está fallando. Seguir manejando así acelera el daño.",
    urgency: "alta",
  },
  {
    title: "Demora en entrar el cambio",
    description:
      "Pasas de parking a drive o a reversa y el carro tarda uno o varios segundos en responder, a veces con un golpe cuando por fin engrana.",
    cause:
      "Casi siempre es nivel o estado del fluido ATF, presión baja o solenoides pegados. Es de las fallas que más barato sale atender temprano.",
    urgency: "media",
  },
  {
    title: "La reversa no entra o entra tarde",
    description:
      "El carro camina bien hacia adelante pero al poner reversa no responde, responde tarde o se siente floja.",
    cause:
      "Puede ser presión hidráulica, el paquete de embragues de reversa o el cuerpo de válvulas. Requiere diagnóstico antes de mover nada.",
    urgency: "alta",
  },
  {
    title: "Se encendió la luz del motor",
    description:
      "Aparece el testigo de check engine, o el tablero muestra un aviso de transmisión, y a veces el carro entra en modo de emergencia y se queda en una sola marcha.",
    cause:
      "El módulo de transmisión guardó un código de falla. Ese código dice exactamente qué está fallando, y leerlo con el escáner es gratis en el taller.",
    urgency: "alta",
  },
  {
    title: "Olor a quemado o fluido oscuro",
    description:
      "Notas olor a quemado después de manejar, o al revisar la varilla el fluido se ve marrón oscuro o negro en vez de rojo.",
    cause:
      "El fluido ATF perdió sus propiedades y ya no está lubricando ni enfriando. Cambiarlo a tiempo evita que el daño llegue a las piezas internas.",
    urgency: "alta",
  },
  {
    title: "Manchas rojizas debajo del carro",
    description:
      "Encuentras un charco o goteo de color rojizo o marrón donde estacionas, distinto al negro del aceite de motor.",
    cause:
      "Es fuga de fluido de transmisión, normalmente por retenes, la bandeja del cárter o el enfriador. Si el nivel baja demasiado la caja se daña rápido.",
    urgency: "alta",
  },
  {
    title: "Ruido o vibración al cambiar",
    description:
      "Escuchas un zumbido, un chillido o un golpeteo que aparece justo cuando la caja cambia de velocidad, y que cambia según la marcha.",
    cause:
      "Puede ir desde el convertidor de torque hasta rodamientos internos. Conviene revisarlo antes de que el ruido pase a ser una falla mecánica mayor.",
    urgency: "media",
  },
]
