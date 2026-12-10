import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface ProgresoState {
  mejorPuntuacionQuiz: number;
  quizzesCompletados: number;
  audiosEscuchados: string[];
}

interface ProgresoContextType {
  progreso: ProgresoState;
  registrarResultadoQuiz: (aciertos: number) => void;
  registrarAudioEscuchado: (claveObra: string) => void;
}

const ESTADO_INICIAL: ProgresoState = {
  mejorPuntuacionQuiz: 0,
  quizzesCompletados: 0,
  audiosEscuchados: [],
};

const ProgresoContext = createContext<ProgresoContextType | undefined>(undefined);

export function ProgresoProvider({ children }: { children: ReactNode }) {
  const [progreso, setProgreso] = useState<ProgresoState>(() => {
    const guardado = localStorage.getItem('atlas_arte_progreso');
    return guardado ? JSON.parse(guardado) : ESTADO_INICIAL;
  });

  useEffect(() => {
    localStorage.setItem('atlas_arte_progreso', JSON.stringify(progreso));
  }, [progreso]);

  const registrarResultadoQuiz = (aciertos: number) => {
    setProgreso((prev) => ({
      ...prev,
      quizzesCompletados: prev.quizzesCompletados + 1,
      mejorPuntuacionQuiz: Math.max(prev.mejorPuntuacionQuiz, aciertos),
    }));
  };

  const registrarAudioEscuchado = (claveObra: string) => {
    setProgreso((prev) => {
      if (prev.audiosEscuchados.includes(claveObra)) return prev;
      return {
        ...prev,
        audiosEscuchados: [...prev.audiosEscuchados, claveObra],
      };
    });
  };

  return (
    <ProgresoContext.Provider
      value={{ progreso, registrarResultadoQuiz, registrarAudioEscuchado }}
    >
      {children}
    </ProgresoContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProgreso() {
  const ctx = useContext(ProgresoContext);
  if (!ctx) throw new Error('useProgreso debe usarse dentro de ProgresoProvider');
  return ctx;
}