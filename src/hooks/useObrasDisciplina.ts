import { useState, useEffect } from 'react';
import type { ObraArte } from '../data/arquitectura';
import { obtenerObrasAPI } from '../services/obrasApi';

export function useObrasDisciplina(
  disciplina: 'Arquitectura' | 'Pintura' | 'Escultura',
  datosLocales: ObraArte[]
) {
  const [obras, setObras] = useState<ObraArte[]>(datosLocales);

  useEffect(() => {
    let activo = true;

    obtenerObrasAPI(disciplina)
      .then((obrasBD) => {
        if (!activo || obrasBD.length === 0) return;

        // Evita duplicados por nombre de obra y coloca primero las obras de MySQL
        const nombresBD = new Set(obrasBD.map((o) => o.obraDestacada.toLowerCase()));
        const localesSinDuplicar = datosLocales.filter(
          (local) => !nombresBD.has(local.obraDestacada.toLowerCase())
        );

        setObras([...obrasBD, ...localesSinDuplicar]);
      })
      .catch(() => {
        // Si Spring Boot no está arrancado, mantiene los datos locales sin romper la web
        if (activo) setObras(datosLocales);
      });

    return () => {
      activo = false;
    };
  }, [disciplina, datosLocales]);

  return obras;
}