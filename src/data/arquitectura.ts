export type EpocaHistorica =|'Antigüedad'|'Edad Media'|'Edad Moderna'|'Siglo XIX'|'Siglo XX - XXI';

export interface ObraArte {
  id: number;
  estilo: string;
  epoca: EpocaHistorica;
  siglos: string;
  obraDestacada: string;
  autor?: string;
  ubicacion: string;
  imagen: string;
  resumen: string;
  caracteristicas: string[];
}

export type EstiloArquitectonico = ObraArte;

export const listaEstilos: ObraArte[] = [
  {
    id: 1,
    estilo: "Arquitectura Megalítica",
    epoca: "Antigüedad",
    siglos: "V - II milenio a. C.",
    obraDestacada: "Stonehenge",
    ubicacion: "Wiltshire, Reino Unido",
    imagen: "/Stonehenge.jpg",
    resumen: "Primeras construcciones monumentales de la humanidad realizadas con enormes bloques de piedra sin argamasa, vinculadas a ritos funerarios y observaciones astronómicas.",
    caracteristicas: ["Sistema adintelado (trilitos)", "Uso de menhires y dólmenes", "Alineación solar", "Piedra sin labrar o desbastada"]
  },
  {
    id: 2,
    estilo: "Arquitectura Egipcia",
    epoca: "Antigüedad",
    siglos: "3100 - 30 a. C.",
    obraDestacada: "Pirámides de Guiza",
    ubicacion: "Guiza, Egipto",
    imagen: "/piramidesDeQuiza.jpg",
    resumen: "Arquitectura monumental construida en piedra para la eternidad, centrada en tumbas reales y grandes templos dedicados a los dioses y al poder del faraón.",
    caracteristicas: ["Monumentalidad y colosalismo", "Muros en talud (inclinados)", "Columnas papiriformes y lotiformes", "Arquitectura arquitrabada (sin arcos)"]
  },
  {
    id: 3,
    estilo: "Arquitectura Griega Clásica",
    epoca: "Antigüedad",
    siglos: "Siglos V - IV a. C.",
    obraDestacada: "El Partenón",
    ubicacion: "Atenas, Grecia",
    imagen: "/partenoo¡n.jpg",
    resumen: "Búsqueda de la perfección matemática, la armonía y la escala humana. Desarrolló los tres órdenes clásicos (dórico, jónico y corintio) y aplicó correcciones ópticas.",
    caracteristicas: ["Órdenes dórico, jónico y corintio", "Frontones triangulares", "Correcciones ópticas (éntasis)", "Construcción en mármol blanco"]
  },
  {
    id: 4,
    estilo: "Arquitectura Romana",
    epoca: "Antigüedad",
    siglos: "Siglo I a. C. - V d. C.",
    obraDestacada: "El Panteón de Agripa",
    ubicacion: "Roma, Italia",
    imagen: "/panteon.jpg",
    resumen: "Pragmática e ingenieril. Revolucionó la historia al dominar el arco de medio punto, la bóveda, la cúpula y el hormigón romano (opus caementicium).",
    caracteristicas: ["Arco de medio punto y bóveda de cañón", "Uso del hormigón y ladrillo", "Grandes cúpulas (óculo central)", "Obras civiles: acueductos, teatros y termas"]
  },
  {
    id: 5,
    estilo: "Arquitectura Bizantina",
    epoca: "Edad Media",
    siglos: "Siglos IV - XV",
    obraDestacada: "Basílica de Santa Sofía",
    ubicacion: "Estambul, Turquía",
    imagen: "/santaSofia.jpg",
    resumen: "Fusión de la ingeniería romana con el lujo oriental. Logró sostener gigantescas cúpulas sobre plantas cuadradas gracias al invento de las pechinas.",
    caracteristicas: ["Cúpulas sobre pechinas", "Planta de cruz griega", "Interiores cubiertos de mosaicos dorados", "Capitel bizantino con cimacio"]
  },
  {
    id: 6,
    estilo: "Arquitectura Islámica",
    epoca: "Edad Media",
    siglos: "Siglos VII - XV",
    obraDestacada: "La Alhambra",
    ubicacion: "Granada, España",
    imagen: "/Alhambra.jpg",
    resumen: "Arquitectura intimista que prioriza la riqueza interior frente a exteriores austeros. El agua, la luz y la geometría crean espacios sensoriales únicos.",
    caracteristicas: ["Arcos de herradura y lobulados", "Decoración geométrica (lacería) y vegetal (ataurique)", "Bóvedas de mocárabes", "Uso estético del agua y jardines"]
  },
  {
    id: 7,
    estilo: "Arquitectura Románica",
    epoca: "Edad Media",
    siglos: "Siglos XI - XII",
    obraDestacada: "Catedral de Santiago de Compostela",
    ubicacion: "Galicia, España",
    imagen: "/santiagoDeCompostela.jpg",
    resumen: "Primer gran estilo internacional europeo tras la caída de Roma. Edificios sólidos de piedra con aspecto de fortaleza que invitaban al recogimiento espiritual.",
    caracteristicas: ["Muros muy gruesos con pocos vanos", "Arco de medio punto", "Bóveda de cañón y contrafuertes", "Planta de cruz latina con girola"]
  },
  {
    id: 8,
    estilo: "Arquitectura Gótica",
    epoca: "Edad Media",
    siglos: "Siglos XII - XVI",
    obraDestacada: "Catedral de Notre-Dame",
    ubicacion: "París, Francia",
    imagen: "/notre-dame.jpg",
    resumen: "Obsesión por la altura y la luz divina. El sistema de arbotantes exteriores liberó a los muros de su función de carga, permitiendo cubrirlos de vidrieras.",
    caracteristicas: ["Arco apuntado u ojival", "Bóveda de crucería", "Arbotantes y pináculos", "Grandes rosetones y vidrieras"]
  },
  {
    id: 9,
    estilo: "Renacimiento",
    epoca: "Edad Moderna",
    siglos: "Siglos XV - XVI",
    obraDestacada: "Cúpula de Santa María del Fiore",
    ubicacion: "Florencia, Italia",
    imagen: "/santaMariaDeFiore.jpg",
    resumen: "Vuelta a los cánones clásicos de Grecia y Roma bajo una mentalidad humanista. Predomina la racionalidad, la perspectiva lineal y la armonía de proporciones.",
    caracteristicas: ["Simetría y claridad geométrica", "Recuperación de los órdenes clásicos", "Cúpulas semiesféricas", "Palacios urbanos con almohadillado"]
  },
  {
    id: 10,
    estilo: "Barroco",
    epoca: "Edad Moderna",
    siglos: "Siglos XVII - XVIII",
    obraDestacada: "Plaza de San Pedro",
    ubicacion: "Ciudad del Vaticano",
    imagen: "/PlazaDeSanPedro.jpg",
    resumen: "Arquitectura teatral, dinámica y persuasiva al servicio de la Contrarreforma y las monarquías absolutas. Abandona la línea recta por curvas cóncavas y convexas.",
    caracteristicas: ["Plantas elípticas y muros ondulados", "Efectos dramáticos de luz y sombra", "Abundante ornamentación y dorado", "Integración con el urbanismo"]
  },
  {
    id: 11,
    estilo: "Neoclasicismo",
    epoca: "Edad Moderna",
    siglos: "Finales s. XVIII - Principios s. XIX",
    obraDestacada: "Puerta de Brandeburgo",
    ubicacion: "Berlín, Alemania",
    imagen: "/Brandenburger.jpg",
    resumen: "Reacción ilustrada contra los excesos decorativos del Barroco y Rococó. Regresa a la pureza austera y monumental de los templos griegos y romanos.",
    caracteristicas: ["Líneas rectas y sobriedad decorativa", "Pórticos con columnas y frontones", "Edificios públicos: museos y bibliotecas", "Proporción rigurosa"]
  },
  {
    id: 12,
    estilo: "Arquitectura del Hierro",
    epoca: "Siglo XIX",
    siglos: "Segunda mitad del siglo XIX",
    obraDestacada: "Torre Eiffel",
    ubicacion: "París, Francia",
    imagen: "/torre eiffel.jpg",
    resumen: "Fruto de la Revolución Industrial. Los ingenieros sustituyen la piedra por hierro colado, acero y vidrio para cubrir grandes luces en estaciones, mercados y exposiciones.",
    caracteristicas: ["Estructuras metálicas prefabricadas", "Grandes cerramientos de vidrio", "Rapidez de montaje", "Protagonismo de los ingenieros"]
  },
  {
    id: 13,
    estilo: "Modernismo (Art Nouveau)",
    epoca: "Siglo XIX",
    siglos: "1890 - 1910",
    obraDestacada: "Casa Batlló",
    ubicacion: "Barcelona, España",
    imagen: "/cadaBatllo.jpg",
    resumen: "Ruptura total con los estilos históricos. Busca crear un arte nuevo inspirado en las formas orgánicas de la naturaleza, integrando todas las artes decorativas.",
    caracteristicas: ["Líneas curvas y sinuosas (golpe de látigo)", "Motivos vegetales y animales", "Uso de cerámica, vidrio y forja", "Ausencia de ángulos rectos"]
  },
  {
    id: 14,
    estilo: "Movimiento Moderno (Racionalismo)",
    epoca: "Siglo XX - XXI",
    siglos: "1920 - 1960",
    obraDestacada: "Villa Savoye",
    ubicacion: "Poissy, Francia",
    imagen: "/villaSavoye.jpg",
    resumen: "Liderado por Le Corbusier y la Bauhaus bajo el lema 'la forma sigue a la función'. Elimina todo adorno y apuesta por volúmenes blancos, hormigón y vidrio.",
    caracteristicas: ["Edificios sobre pilotis (pilares)", "Fachada libre y ventanas corridas", "Cubierta ajardinada", "Ausencia total de ornamentación"]
  },
  {
    id: 15,
    estilo: "Deconstructivismo",
    epoca: "Siglo XX - XXI",
    siglos: "Finales s. XX - Actualidad",
    obraDestacada: "Museo Guggenheim Bilbao",
    ubicacion: "Bilbao, España",
    imagen: "/museoGuggenheim.jpg",
    resumen: "Rompe con las reglas de la geometría euclidiana mediante software de diseño 3D. Crea edificios fragmentados, curvos y aparentemente inestables que actúan como esculturas.",
    caracteristicas: ["Formas no lineales y fragmentadas", "Revestimientos de titanio y acero", "Diseño asistido por ordenador", "Sensación de movimiento y caos controlado"]
  }
];