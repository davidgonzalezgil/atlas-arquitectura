import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface ObraFavorita {
  clave: string; // ej: "arquitectura-1"
  disciplina: 'Arquitectura' | 'Pintura' | 'Escultura';
  id: number;
}

interface FavoritosContextType {
  favoritos: ObraFavorita[];
  toggleFavorito: (disciplina: 'Arquitectura' | 'Pintura' | 'Escultura', id: number) => void;
  esFavorito: (disciplina: 'Arquitectura' | 'Pintura' | 'Escultura', id: number) => boolean;
}

const FavoritosContext = createContext<FavoritosContextType | undefined>(undefined);

export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [favoritos, setFavoritos] = useState<ObraFavorita[]>(() => {
    const guardados = localStorage.getItem('atlas_arte_favoritos');
    return guardados ? JSON.parse(guardados) : [];
  });

  useEffect(() => {
    localStorage.setItem('atlas_arte_favoritos', JSON.stringify(favoritos));
  }, [favoritos]);

  const toggleFavorito = (disciplina: 'Arquitectura' | 'Pintura' | 'Escultura', id: number) => {
    const clave = `${disciplina.toLowerCase()}-${id}`;
    setFavoritos((prev) =>
      prev.some((item) => item.clave === clave)
        ? prev.filter((item) => item.clave !== clave)
        : [...prev, { clave, disciplina, id }]
    );
  };

  const esFavorito = (disciplina: 'Arquitectura' | 'Pintura' | 'Escultura', id: number) => {
    const clave = `${disciplina.toLowerCase()}-${id}`;
    return favoritos.some((item) => item.clave === clave);
  };

  return (
    <FavoritosContext.Provider value={{ favoritos, toggleFavorito, esFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavoritos() {
  const context = useContext(FavoritosContext);
  if (!context) throw new Error('useFavoritos debe usarse dentro de FavoritosProvider');
  return context;
}