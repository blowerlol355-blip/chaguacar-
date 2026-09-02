/**
 * Preguntas frecuentes.
 *
 * Cada pregunta esta redactada tal como la gente la escribe en Google
 * ("cuanto cuesta reparar una caja automatica en Caracas"), porque el texto
 * visible de la respuesta es lo que Google indexa para busquedas de cola larga.
 *
 * Este mismo arreglo alimenta la seccion visible y el marcado FAQPage.
 * Google exige que el contenido del marcado sea visible en la pagina, asi que
 * no agregues aqui nada que no se muestre.
 */

export interface FaqItem {
  question: string
  answer: string
}

export const faqs: FaqItem[] = [
  {
    question: "¿Cuánto cuesta reparar una caja automática en Caracas?",
    answer:
      "El costo depende de la falla real de tu transmisión, no del modelo del carro. No es lo mismo un cambio de fluido ATF que reconstruir un cuerpo de válvulas o reemplazar el convertidor de torque. Por eso hacemos el diagnóstico computarizado sin costo y te entregamos un presupuesto cerrado por escrito antes de desarmar nada. Nunca empezamos un trabajo sin que apruebes el monto.",
  },
  {
    question: "¿Cómo sé si mi caja automática está dañada?",
    answer:
      "Las señales más comunes son: el cambio entra golpeado o con tirones, el motor sube de revoluciones pero el carro no acelera, hay demora al pasar de parking a drive, se enciende la luz de check engine, se siente olor a quemado o aparecen manchas rojizas debajo del vehículo. Si notas cualquiera de estas, deja de manejarlo y tráelo. Seguir rodando con una transmisión fallando convierte una reparación menor en un reemplazo completo.",
  },
  {
    question: "¿Cada cuánto se debe cambiar el aceite de la caja automática?",
    answer:
      "En condiciones de Caracas, con tráfico pesado y muchas pendientes, recomendamos cambiar el fluido ATF cada 40.000 a 60.000 kilómetros. El calor y el tránsito de arranque y pare degradan el fluido mucho más rápido que en carretera. Usamos fluido sintético según la especificación del fabricante, como Dexron VI, Motorcraft o ATF Toyota, nunca fluidos genéricos.",
  },
  {
    question: "¿Cuánto tiempo tarda la reparación de una transmisión automática?",
    answer:
      "Un mantenimiento preventivo con cambio de fluido y filtro se hace el mismo día. Una reparación de cuerpo de válvulas o solenoides suele tomar de dos a tres días. Una reconstrucción completa de la caja automática toma entre cinco y ocho días hábiles, dependiendo de la disponibilidad de los repuestos. Te damos la fecha estimada al aprobar el presupuesto y te avisamos por WhatsApp si algo cambia.",
  },
  {
    question: "¿Reparan cajas automáticas de todas las marcas?",
    answer:
      "Sí. Trabajamos transmisiones automáticas de Chevrolet, Toyota, Ford, Jeep, Dodge, Mitsubishi, Mazda, Nissan, Volkswagen, Hyundai, Honda, Kia, Citroën y Peugeot, entre más de veinte marcas. Tenemos escáneres OEM para leer el módulo de transmisión de cada fabricante, que es lo que permite un diagnóstico preciso en vez de cambiar piezas a ciegas.",
  },
  {
    question: "¿El diagnóstico de la transmisión tiene costo?",
    answer:
      "El diagnóstico computarizado es gratuito. Conectamos el escáner al módulo de transmisión, leemos los códigos de falla, revisamos el estado y nivel del fluido y hacemos prueba de ruta. Con eso te explicamos qué tiene tu caja automática y cuáles son tus opciones, sin compromiso de dejar el vehículo.",
  },
  {
    question: "¿Qué garantía dan en la reparación de cajas automáticas?",
    answer:
      "Todos nuestros trabajos llevan garantía escrita de 12 meses o 20.000 kilómetros, lo que ocurra primero. La garantía se entrega en papel, con el detalle de qué se reparó y qué repuestos se instalaron. Trabajamos con repuestos OEM y kits de reparación de marca reconocida, que es lo que nos permite respaldar el trabajo.",
  },
  {
    question: "¿Es mejor reparar o cambiar la caja automática completa?",
    answer:
      "Casi siempre conviene reparar. Muchas fallas que parecen graves vienen del cuerpo de válvulas, los solenoides o el convertidor de torque, y se resuelven sin sustituir la transmisión completa. Solo recomendamos el reemplazo cuando el daño interno es estructural y reconstruir sale más caro que instalar una unidad. Te mostramos las piezas afectadas para que tomes la decisión con información.",
  },
  {
    question: "¿Dónde está ubicado el taller y qué zonas de Caracas atienden?",
    answer:
      "Estamos en la Urbanización El Marqués, Avenida Rómulo Gallegos, Edificio Toledo, planta baja, Caracas. Atendemos clientes de todo el área metropolitana, incluyendo Los Dos Caminos, Petare, La Urbina, Boleíta, Chacao, Altamira y el resto del Municipio Sucre y el Distrito Capital. Abrimos de lunes a sábado de 8:00 a 17:00.",
  },
  {
    question: "¿Necesito cita previa para llevar mi carro?",
    answer:
      "No es obligatoria, pero agendar por WhatsApp te ahorra espera y nos permite tener listo el equipo de diagnóstico para tu marca. Escríbenos al 0414-2435537 con el modelo y año de tu vehículo y la falla que estás notando, y te damos una hora de atención.",
  },
]
