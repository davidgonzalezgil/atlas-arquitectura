export interface TerminoArte {
  id: number;
  termino: string;
  categoria: 'Arquitectura' | 'Pintura' | 'Escultura' | 'General';
  definicion: string;
  ejemplo: string;
}

export const GLOSARIO_ARTE: TerminoArte[] = [
  {
    id: 1,
    termino: 'Arco apuntado (Ojival)',
    categoria: 'Arquitectura',
    definicion: 'Arco formado por dos tramos curvos que se encuentran en ángulo en la clave, permitiendo elevar más las bóvedas y descargar mejor el peso hacia los pilares.',
    ejemplo: 'Catedral de Notre Dame de París'
  },
  {
    id: 2,
    termino: 'Arbotante',
    categoria: 'Arquitectura',
    definicion: 'Arco exterior que transmite el empuje lateral de las bóvedas hacia los contrafuertes externos, permitiendo abrir grandes ventanales en los muros.',
    ejemplo: 'Arquitectura Gótica'
  },
  {
    id: 3,
    termino: 'Claroscuro / Tenebrismo',
    categoria: 'Pintura',
    definicion: 'Contraste marcado entre zonas muy iluminadas y sombras profundas para dar volumen dramático y focalizar la atención en las figuras principales.',
    ejemplo: 'Las Meninas (Velázquez)'
  },
  {
    id: 4,
    termino: 'Contrapposto',
    categoria: 'Escultura',
    definicion: 'Postura clásica en la que el peso del cuerpo descansa sobre una pierna mientras la otra queda relajada, generando una curva natural en caderas y hombros.',
    ejemplo: 'El David (Miguel Ángel)'
  },
  {
    id: 5,
    termino: 'Perspectiva aérea',
    categoria: 'Pintura',
    definicion: 'Técnica que simula la profundidad atmosférica difuminando los contornos y enfriando los colores de los objetos más lejanos.',
    ejemplo: 'Las Meninas y La Gioconda'
  },
  {
    id: 6,
    termino: 'Plein air (Al aire libre)',
    categoria: 'Pintura',
    definicion: 'Práctica pictórica de salir del taller para pintar directamente frente al paisaje natural, captando los cambios reales de la luz y la atmósfera.',
    ejemplo: 'Impresión, sol naciente (Monet)'
  },
  {
    id: 7,
    termino: 'Sfumato',
    categoria: 'Pintura',
    definicion: 'Difuminado suave de los contornos mediante capas translúcidas de pintura para eliminar las líneas duras y lograr transiciones naturales de luz y sombra.',
    ejemplo: 'La Gioconda (Leonardo da Vinci)'
  },
  {
    id: 8,
    termino: 'Terribilità',
    categoria: 'Escultura',
    definicion: 'Término italiano que describe la fuerza expresiva contenida, la tensión psicológica y la mirada penetrante características de las obras de Miguel Ángel.',
    ejemplo: 'El David (Miguel Ángel)'
  },
  {
    id: 9,
    termino: 'Planta basilical',
    categoria: 'Arquitectura',
    definicion: 'Distribución arquitectónica longitudinal dividida en varias naves (normalmente tres o cinco) separadas por columnas, rematada en un ábside.',
    ejemplo: 'Catedral de Santiago de Compostela'
  },
  {
    id: 10,
    termino: 'Talla directa',
    categoria: 'Escultura',
    definicion: 'Procedimiento escultórico consistente en desbastar directamente un bloque sólido de piedra, mármol o madera sin moldeado previo.',
    ejemplo: 'Apolo y Dafne (Bernini)'
  }
];