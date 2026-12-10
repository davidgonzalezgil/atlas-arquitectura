export interface UbicacionMapa {
  clave: string; // ej: "Arquitectura-1"
  lat: number;
  lng: number;
  ciudad: string;
}

export const COORDENADAS_OBRAS: UbicacionMapa[] = [
  // Arquitectura
  { clave: 'Arquitectura-1', lat: 51.1789, lng: -1.8262, ciudad: 'Wiltshire, Reino Unido' },
  { clave: 'Arquitectura-2', lat: 29.9792, lng: 31.1342, ciudad: 'Guiza, Egipto' },
  { clave: 'Arquitectura-3', lat: 37.9715, lng: 23.7267, ciudad: 'Atenas, Grecia' },
  { clave: 'Arquitectura-4', lat: 41.8986, lng: 12.4769, ciudad: 'Roma, Italia' },
  { clave: 'Arquitectura-5', lat: 41.0086, lng: 28.9802, ciudad: 'Estambul, Turquía' },
  { clave: 'Arquitectura-6', lat: 37.1761, lng: -3.5881, ciudad: 'Granada, España' },
  { clave: 'Arquitectura-7', lat: 42.8806, lng: -8.5446, ciudad: 'Santiago de Compostela, España' },
  { clave: 'Arquitectura-8', lat: 48.853, lng: 2.3499, ciudad: 'París, Francia' },
  { clave: 'Arquitectura-9', lat: 43.7731, lng: 11.256, ciudad: 'Florencia, Italia' },
  { clave: 'Arquitectura-10', lat: 41.9022, lng: 12.4568, ciudad: 'Ciudad del Vaticano' },
  { clave: 'Arquitectura-11', lat: 52.5163, lng: 13.3777, ciudad: 'Berlín, Alemania' },
  { clave: 'Arquitectura-12', lat: 48.8584, lng: 2.2945, ciudad: 'París, Francia' },
  { clave: 'Arquitectura-13', lat: 41.3917, lng: 2.1649, ciudad: 'Barcelona, España' },
  { clave: 'Arquitectura-14', lat: 48.9244, lng: 2.0283, ciudad: 'Poissy, Francia' },
  { clave: 'Arquitectura-15', lat: 43.2687, lng: -2.934, ciudad: 'Bilbao, España' },

  // Pintura
  { clave: 'Pintura-1', lat: 43.377, lng: -4.1194, ciudad: 'Santillana del Mar, España' },
  { clave: 'Pintura-2', lat: 48.8606, lng: 2.3376, ciudad: 'París, Francia' },
  { clave: 'Pintura-3', lat: 40.4138, lng: -3.6921, ciudad: 'Madrid, España' },
  { clave: 'Pintura-4', lat: 48.8594, lng: 2.2672, ciudad: 'París, Francia' },
  { clave: 'Pintura-5', lat: 40.4086, lng: -3.6946, ciudad: 'Madrid, España' },
  { clave: 'Pintura-6', lat: 51.5089, lng: -0.1283, ciudad: 'Londres, Reino Unido' },
  { clave: 'Pintura-7', lat: 40.4138, lng: -3.6921, ciudad: 'Madrid, España' },

  // Escultura
  { clave: 'Escultura-1', lat: 48.2052, lng: 16.3598, ciudad: 'Viena, Austria' },
  { clave: 'Escultura-2', lat: 52.5202, lng: 13.3977, ciudad: 'Berlín, Alemania' },
  { clave: 'Escultura-3', lat: 41.9028, lng: 12.4981, ciudad: 'Roma, Italia' },
  { clave: 'Escultura-4', lat: 42.8806, lng: -8.545, ciudad: 'Santiago de Compostela, España' },
  { clave: 'Escultura-5', lat: 43.7768, lng: 11.2587, ciudad: 'Florencia, Italia' },
  { clave: 'Escultura-6', lat: 41.9142, lng: 12.4922, ciudad: 'Roma, Italia' },
  { clave: 'Escultura-7', lat: 48.8553, lng: 2.3158, ciudad: 'París, Francia' },
];