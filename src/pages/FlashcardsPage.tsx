import { useState, useMemo } from 'react';
import { listaEstilos, type ObraArte } from '../data/arquitectura';
import { listaPintura } from '../data/pintura';
import { listaEscultura } from '../data/escultura';
import { useObrasDisciplina } from '../hooks/useObrasDisciplina';
import { ObraDelDia } from '../components/ObraDelDia';
import { ModoExposicion } from '../components/ModoExposicion';

type FiltroDisciplina = 'Todas' | 'Arquitectura' | 'Pintura' | 'Escultura';

interface ObraConDisciplina extends ObraArte {
  disciplina: 'Arquitectura' | 'Pintura' | 'Escultura';
}

export function FlashcardsPage() {
  const arq = useObrasDisciplina('Arquitectura', listaEstilos);
  const pint = useObrasDisciplina('Pintura', listaPintura);
  const esc = useObrasDisciplina('Escultura', listaEscultura);

  const todasLasObras: ObraConDisciplina[] = useMemo(() => {
    return [
      ...arq.map((o) => ({ ...o, disciplina: 'Arquitectura' as const })),
      ...pint.map((o) => ({ ...o, disciplina: 'Pintura' as const })),
      ...esc.map((o) => ({ ...o, disciplina: 'Escultura' as const })),
    ];
  }, [arq, pint, esc]);

  const [filtro, setFiltro] = useState<FiltroDisciplina>('Todas');
  const [indice, setIndice] = useState(0);
  const [volteada, setVolteada] = useState(false);
  const [enExposicion, setEnExposicion] = useState(false);

  const baraja = useMemo(() => {
    return todasLasObras.filter((o) => filtro === 'Todas' || o.disciplina === filtro);
  }, [todasLasObras, filtro]);

  const indiceSeguro = baraja.length > 0 ? indice % baraja.length : 0;
  const obraActual = baraja[indiceSeguro];

  const cambiarFiltro = (nuevo: FiltroDisciplina) => {
    setFiltro(nuevo);
    setIndice(0);
    setVolteada(false);
  };

  const siguiente = () => {
    setVolteada(false);
    setTimeout(() => {
      setIndice((prev) => (prev + 1) % baraja.length);
    }, 120);
  };

  const anterior = () => {
    setVolteada(false);
    setTimeout(() => {
      setIndice((prev) => (prev - 1 + baraja.length) % baraja.length);
    }, 120);
  };

  const aleatoria = () => {
    if (baraja.length <= 1) return;
    setVolteada(false);
    let nuevo = Math.floor(Math.random() * baraja.length);
    if (nuevo === indiceSeguro) nuevo = (nuevo + 1) % baraja.length;
    setIndice(nuevo);
  };

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Sala de Estudio · Flashcards</h1>
        <p>Pulsa la tarjeta para girarla en 3D y comprobar tus conocimientos antes del examen</p>

        <div className="filtros">
          {(['Todas', 'Arquitectura', 'Pintura', 'Escultura'] as FiltroDisciplina[]).map((d) => (
            <button
              key={d}
              type="button"
              className={`btn-filtro ${filtro === d ? 'activo' : ''}`}
              onClick={() => cambiarFiltro(d)}
            >
              {d}
            </button>
          ))}
          <button
            type="button"
            className="btn-filtro"
            onClick={() => setEnExposicion(true)}
          >
            🖼️ Abrir Modo Exposición
          </button>
        </div>
      </header>

      <ObraDelDia
        obras={todasLasObras}
        onAbrirExposicion={() => setEnExposicion(true)}
      />

      {obraActual && (
        <div className="flashcard-wrapper">
          <div className="flashcard-progreso">
            <span>Tarjeta {indiceSeguro + 1} de {baraja.length}</span>
            <span className="epoca-tag">{obraActual.disciplina}</span>
          </div>

          <div
            className={`flashcard-escena ${volteada ? 'volteada' : ''}`}
            onClick={() => setVolteada(!volteada)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setVolteada(!volteada);
              }
            }}
          >
            <div className="flashcard-inner">
              {/* CARA DELANTERA */}
              <div className="flashcard-cara flashcard-frente">
                <img
                  src={obraActual.imagen}
                  alt="Adivina la obra"
                  className="flashcard-img"
                />
                <div className="flashcard-pie-frente">
                  <p>¿Qué obra y estilo es?</p>
                  <span>Haz clic para girar ↻</span>
                </div>
              </div>

              {/* CARA TRASERA */}
              <div className="flashcard-cara flashcard-dorso">
                <div className="obra-dia-meta">
                  <span className="epoca-tag">{obraActual.epoca}</span>
                  <span className="epoca-tag">{obraActual.siglos}</span>
                </div>
                <h2>{obraActual.obraDestacada}</h2>
                <p className="flashcard-estilo">
                  {obraActual.estilo}
                  {obraActual.autor ? ` · ${obraActual.autor}` : ''}
                </p>
                <p className="flashcard-ubicacion">📍 {obraActual.ubicacion}</p>
                <p className="flashcard-resumen">{obraActual.resumen}</p>
                <span className="flashcard-hint">Haz clic para volver a la imagen ↺</span>
              </div>
            </div>
          </div>

          <div className="flashcard-controles">
            <button type="button" className="btn-filtro" onClick={anterior}>
              ← Anterior
            </button>
            <button type="button" className="btn-filtro" onClick={aleatoria}>
              🎲 Aleatoria
            </button>
            <button type="button" className="btn-desplegable" onClick={siguiente}>
              Siguiente →
            </button>
          </div>
        </div>
      )}

      {enExposicion && (
        <ModoExposicion
          obras={baraja}
          indiceInicial={indiceSeguro}
          onCerrar={() => setEnExposicion(false)}
        />
      )}
    </div>
  );
}