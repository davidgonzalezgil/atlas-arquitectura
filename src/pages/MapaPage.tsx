import { useState, useMemo } from 'react';
import { listaEstilos, type ObraArte } from '../data/arquitectura';
import { listaPintura } from '../data/pintura';
import { listaEscultura } from '../data/escultura';
import { useObrasDisciplina } from '../hooks/useObrasDisciplina';

type DisciplinaFiltro = 'Todas' | 'Arquitectura' | 'Pintura' | 'Escultura';

interface ObraConDisciplina extends ObraArte {
  disciplina: 'Arquitectura' | 'Pintura' | 'Escultura';
}

export function MapaPage() {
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

  const [disciplinaActiva, setDisciplinaActiva] = useState<DisciplinaFiltro>('Todas');
  const [obraSeleccionada, setObraSeleccionada] = useState<ObraConDisciplina | null>(
    () => (todasLasObras.length > 0 ? todasLasObras[0] : null)
  );

  const obrasFiltradas = todasLasObras.filter(
    (obra) => disciplinaActiva === 'Todas' || obra.disciplina === disciplinaActiva
  );

  const obraActual = obraSeleccionada || obrasFiltradas[0] || null;

  // Genera la URL directa a Google Maps con el nombre de la obra y su ubicación
  const generarUrlGoogleMaps = (obra: ObraConDisciplina) => {
    const query = `${obra.obraDestacada}, ${obra.ubicacion}`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  };

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Ubicación de las Obras</h1>
        <p>Selecciona una obra para ver su ficha y abrir su ubicación exacta en Google Maps</p>

        <div className="filtros">
          {(['Todas', 'Arquitectura', 'Pintura', 'Escultura'] as DisciplinaFiltro[]).map((disc) => (
            <button
              key={disc}
              type="button"
              className={`btn-filtro ${disciplinaActiva === disc ? 'activo' : ''}`}
              onClick={() => setDisciplinaActiva(disc)}
            >
              {disc}
            </button>
          ))}
        </div>
      </header>

      <div className="mapa-layout">
        {/* Columna izquierda: Lista limpia de obras */}
        <div
          className="comparador-columna"
          style={{ maxHeight: '600px', overflowY: 'auto', padding: '0.75rem' }}
        >
          {obrasFiltradas.map((obra) => {
            const estaActiva =
              obraActual?.obraDestacada === obra.obraDestacada &&
              obraActual?.disciplina === obra.disciplina;

            return (
              <button
                key={`${obra.disciplina}-${obra.id}-${obra.obraDestacada}`}
                type="button"
                onClick={() => setObraSeleccionada(obra)}
                className="fila-comparativa"
                style={{
                  width: '100%',
                  textAlign: 'left',
                  background: estaActiva ? 'rgba(124, 45, 54, 0.12)' : 'transparent',
                  border: estaActiva ? '1px solid #7c2d36' : '1px solid transparent',
                  borderBottom: '1px solid #e6e2d8',
                  borderRadius: '6px',
                  padding: '0.85rem 0.75rem',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: 'inherit',
                  transition: 'all 0.15s ease',
                }}
              >
                <span style={{ fontWeight: estaActiva ? 700 : 600, fontSize: '0.95rem' }}>
                  {obra.obraDestacada}
                </span>
                <span className="epoca-tag" style={{ flexShrink: 0 }}>
                  {obra.disciplina}
                </span>
              </button>
            );
          })}
        </div>

        {/* Columna derecha: Imagen y botón a Google Maps */}
        {obraActual && (
          <div className="mapa-detalle" style={{ position: 'sticky', top: '1.5rem' }}>
            <img
              src={obraActual.imagen}
              alt={obraActual.obraDestacada}
              className="mapa-detalle-img"
              style={{ height: '300px' }}
            />
            <div className="mapa-detalle-body">
              <span className="epoca-tag">{obraActual.disciplina}</span>
              <h2>{obraActual.obraDestacada}</h2>
              <p style={{ margin: '0.35rem 0 1.25rem', color: '#5c5850', fontSize: '0.92rem' }}>
                📍 {obraActual.ubicacion}
              </p>

              <a
                href={generarUrlGoogleMaps(obraActual)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-desplegable btn-link-mapa"
              >
                Ver en Google Maps ↗
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}