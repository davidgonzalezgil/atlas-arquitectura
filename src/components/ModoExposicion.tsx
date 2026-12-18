import { useEffect, useState, useCallback } from 'react';
import type { ObraArte } from '../data/arquitectura';

interface ObraConDisciplina extends ObraArte {
  disciplina: 'Arquitectura' | 'Pintura' | 'Escultura';
}

interface ModoExposicionProps {
  obras: ObraConDisciplina[];
  indiceInicial?: number;
  onCerrar: () => void;
}

export function ModoExposicion({
  obras,
  indiceInicial = 0,
  onCerrar,
}: ModoExposicionProps) {
  const [indice, setIndice] = useState(indiceInicial);

  const siguiente = useCallback(() => {
    setIndice((prev) => (prev + 1) % obras.length);
  }, [obras.length]);

  const anterior = useCallback(() => {
    setIndice((prev) => (prev - 1 + obras.length) % obras.length);
  }, [obras.length]);

  useEffect(() => {
    const manejarTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar();
      if (e.key === 'ArrowRight') siguiente();
      if (e.key === 'ArrowLeft') anterior();
    };
    window.addEventListener('keydown', manejarTecla);
    return () => window.removeEventListener('keydown', manejarTecla);
  }, [onCerrar, siguiente, anterior]);

  if (obras.length === 0) return null;
  const obra = obras[indice];

  return (
    <div className="exposicion-overlay" role="dialog" aria-modal="true">
      <div className="exposicion-top">
        <span className="exposicion-contador">
          Sala {indice + 1} de {obras.length} · {obra.disciplina}
        </span>
        <button type="button" className="modal-cerrar-expo" onClick={onCerrar}>
          ✕ Cerrar (Esc)
        </button>
      </div>

      <div className="exposicion-centro">
        <button
          type="button"
          className="expo-flecha expo-izq"
          onClick={anterior}
          aria-label="Obra anterior"
        >
          ‹
        </button>

        <div className="exposicion-contenido">
          <div className="exposicion-img-box">
            <img
              key={`${obra.disciplina}-${obra.id}-${obra.obraDestacada}`}
              src={obra.imagen}
              alt={obra.obraDestacada}
              className="exposicion-img"
            />
          </div>

          <div className="exposicion-info">
            <div className="obra-dia-meta">
              <span className="epoca-tag">{obra.epoca}</span>
              <span className="epoca-tag">{obra.siglos}</span>
            </div>
            <h2>{obra.obraDestacada}</h2>
            <p className="expo-sub">
              <strong>{obra.estilo}</strong>
              {obra.autor ? ` · ${obra.autor}` : ''}
              {` · ${obra.ubicacion}`}
            </p>
            <p className="expo-resumen">{obra.resumen}</p>
            {obra.caracteristicas && obra.caracteristicas.length > 0 && (
              <ul className="expo-lista">
                {obra.caracteristicas.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <button
          type="button"
          className="expo-flecha expo-der"
          onClick={siguiente}
          aria-label="Siguiente obra"
        >
          ›
        </button>
      </div>
    </div>
  );
}