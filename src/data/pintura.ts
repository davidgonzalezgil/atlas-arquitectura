import type { ObraArte } from './arquitectura';

export const listaPintura: ObraArte[] = [
  {
    id: 1,
    estilo: "Pintura Rupestre",
    epoca: "Antigüedad",
    siglos: "Hace aprox. 15.000 años",
    obraDestacada: "Bisontes de Altamira",
    autor: "Anónimo (Paleolítico Superior)",
    ubicacion: "Cantabria, España",
    imagen: "/bisontes.jpg",
    resumen: "Primeras manifestaciones pictóricas de la humanidad. Aprovechaban los relieves naturales de la roca para dar volumen realista a los animales.",
    caracteristicas: ["Policromía (ocres, rojos y negros)", "Naturalismo animalista", "Uso del relieve de la cueva", "Pigmentos minerales con grasa animal"]
  },
  {
    id: 2,
    estilo: "Renacimiento (Cinquecento)",
    epoca: "Edad Moderna",
    siglos: "1503 - 1519",
    obraDestacada: "La Gioconda (Mona Lisa)",
    autor: "Leonardo da Vinci",
    ubicacion: "Museo del Louvre, París",
    imagen: "/mona-lisa.jpg",
    resumen: "Obra cumbre del humanismo renacentista. Destaca por el dominio del sfumato, la perspectiva aérea y la profundidad psicológica del retrato.",
    caracteristicas: ["Técnica del sfumato", "Composición piramidal", "Perspectiva atmosférica", "Óleo sobre tabla de álamo"]
  },
  {
    id: 3,
    estilo: "Barroco",
    epoca: "Edad Moderna",
    siglos: "1656",
    obraDestacada: "Las Meninas (La familia de Felipe IV)",
    autor: "Diego Velázquez",
    ubicacion: "Museo del Prado, Madrid",
    imagen: "/las-meninas.jpg",
    resumen: "Obra maestra del Siglo de Oro español. Juega con la perspectiva, el reflejo del espejo y la luz natural para integrar al espectador dentro de la escena palaciega.",
    caracteristicas: ["Dominio de la perspectiva aérea", "Juego de espejos y planos", "Pincelada suelta y precisa", "Realismo psicológico"]
  },
  {
    id: 4,
    estilo: "Impresionismo",
    epoca: "Siglo XIX",
    siglos: "1872",
    obraDestacada: "Impresión, sol naciente",
    autor: "Claude Monet",
    ubicacion: "Museo Marmottan Monet, París",
    imagen: "/sol-naciente.jpg",
    resumen: "Cuadro que dio nombre al movimiento. Captura un instante fugaz de luz al amanecer mediante pinceladas sueltas sin dibujo previo.",
    caracteristicas: ["Pincelada suelta y rápida", "Pintura al aire libre (plein air)", "Protagonismo absoluto de la luz", "Colores puros sin mezclar en paleta"]
  },
  {
    id: 5,
    estilo: "Vanguardias (Cubismo)",
    epoca: "Siglo XX - XXI",
    siglos: "1937",
    obraDestacada: "Guernica",
    autor: "Pablo Picasso",
    ubicacion: "Museo Reina Sofía, Madrid",
    imagen: "/guernica.jpg",
    resumen: "Alegato antibelicista universal que rompe con la perspectiva tradicional mostrando múltiples puntos de vista simultáneos en una dramática escala de grises.",
    caracteristicas: ["Fragmentación geométrica", "Múltiples puntos de vista", "Paleta monocromática (blanco, negro y gris)", "Fuerte carga simbólica y expresiva"]
  },
  {
    id: 6,
    estilo: 'Pintura Gótica Flamenca',
    epoca: 'Edad Media',
    siglos: 'Siglo XV (1434)',
    obraDestacada: 'El matrimonio Arnolfini',
    autor: 'Jan van Eyck',
    ubicacion: 'National Gallery, Londres',
    imagen: '/arnolfini.jpg',
    resumen: 'Obra maestra del primitivo flamenco célebre por el dominio pionero del óleo, el realismo minucioso de las texturas y el uso simbólico del espejo convexo del fondo.',
    caracteristicas: [
      'Perfeccionamiento de la pintura al óleo y veladuras luminosas',
      'Minuciosidad extrema en tejidos, madera y reflejos',
      'Compleja carga simbólica en cada objeto cotidiano',
      'Autorretrato del pintor reflejado en el espejo del fondo'
    ]
  },
  {
    id: 7,
    estilo: 'Romanticismo',
    epoca: 'Siglo XIX',
    siglos: '1814',
    obraDestacada: 'El 3 de mayo en Madrid',
    autor: 'Francisco de Goya',
    ubicacion: 'Museo del Prado, Madrid',
    imagen: '/fusilamientos.jpg',
    resumen: 'Alegato antibelicista de enorme carga emocional que retrata la represión napoleónica mediante pinceladas sueltas, dramatismo lumínico y protagonismo del pueblo anónimo.',
    caracteristicas: [
      'Pincelada enérgica y expresiva que anticipa el expresionismo',
      'Foco dramático de luz artificial sobre la camisa blanca del protagonista',
      'Contraste entre la humanidad de las víctimas y los soldados sin rostro',
      'Crónica histórica comprometida y ruptura con el idealismo neoclásico'
    ]
  }
];