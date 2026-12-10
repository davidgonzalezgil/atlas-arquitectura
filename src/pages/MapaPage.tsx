import { useState, useMemo } from 'react';
import { listaEstilos, type ObraArte } from '../data/arquitectura';
import { listaPintura } from '../data/pintura';
import { listaEscultura } from '../data/escultura';
import { COORDENADAS_OBRAS } from '../data/coordenadas';

interface ObraGeolocalizada extends ObraArte {
  clave: string;
  disciplina: 'Arquitectura' | 'Pintura' | 'Escultura';
  lat: number;
  lng: number;
  ciudad: string;
}

export function MapaPage() {
  const obrasMapa = useMemo<ObraGeolocalizada[]>(() => {
    const todas = [
      ...listaEstilos.map((o) => ({ ...o, clave: `Arquitectura-${o.id}`, disciplina: 'Arquitectura' as const })),
      ...listaPintura.map((o) => ({ ...o, clave: `Pintura-${o.id}`, disciplina: 'Pintura' as const })),
      ...listaEscultura.map((o) => ({ ...o, clave: `Escultura-${o.id}`, disciplina: 'Escultura' as const })),
    ];

    return todas
      .map((obra) => {
        const coord = COORDENADAS_OBRAS.find((c) => c.clave === obra.clave);
        return coord ? { ...obra, ...coord } : null;
      })
      .filter((item): item is ObraGeolocalizada => item !== null);
  }, []);

  const [filtroDisciplina, setFiltroDisciplina] = useState<string>('Todas');
  const [seleccionada, setSeleccionada] = useState<ObraGeolocalizada>(obrasMapa[0]);

  const visibles = obrasMapa.filter(
    (o) => filtroDisciplina === 'Todas' || o.disciplina === filtroDisciplina
  );

  // Proyección sobre ventana geográfica Europa + Egipto (Lat: 26 a 56, Lng: -12 a 36)
  const calcularPosicion = (lat: number, lng: number) => {
    const minLng = -12;
    const maxLng = 36;
    const minLat = 26;
    const maxLat = 56;

    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 100;
    return {
      left: `${Math.min(95, Math.max(5, x))}%`,
      top: `${Math.min(92, Math.max(8, y))}%`,
    };
  };

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Mapa del Patrimonio Artístico</h1>
        <p>Explora la ubicación geográfica de cada obra y museo en Europa y el Mediterráneo</p>

        <div className="filtros">
          {['Todas', 'Arquitectura', 'Pintura', 'Escultura'].map((disc) => (
            <button
              key={disc}
              className={`btn-filtro ${filtroDisciplina === disc ? 'activo' : ''}`}
              onClick={() => setFiltroDisciplina(disc)}
            >
              {disc}
            </button>
          ))}
        </div>
      </header>

      <div className="mapa-layout">
        <div className="mapa-canvas">
          <div className="mapa-cuadricula" />
          <span className="mapa-etiqueta-zona" style={{ top: '22%', left: '24%' }}>REINO UNIDO</span>
          <span className="mapa-etiqueta-zona" style={{ top: '38%', left: '30%' }}>FRANCIA</span>
          <span className="mapa-etiqueta-zona" style={{ top: '52%', left: '15%' }}>ESPAÑA</span>
          <span className="mapa-etiqueta-zona" style={{ top: '48%', left: '50%' }}>ITALIA</span>
          <span className="mapa-etiqueta-zona" style={{ top: '30%', left: '52%' }}>ALEMANIA</span>
          <span className="mapa-etiqueta-zona" style={{ top: '60%', left: '72%' }}>GRECIA / TURQUÍA</span>
          <span className="mapa-etiqueta-zona" style={{ top: '84%', left: '84%' }}>EGIPTO</span>

          {visibles.map((obra) => {
            const pos = calcularPosicion(obra.lat, obra.lng);
            const esActiva = seleccionada.clave === obra.clave;
            return (
              <button
                key={obra.clave}
                className={`chincheta ${esActiva ? 'activa' : ''}`}
                style={pos}
                onClick={() => setSeleccionada(obra)}
                title={`${obra.obraDestacada} (${obra.ciudad})`}
              >
                <span className="chincheta-punto" />
                <span className="chincheta-label">{obra.obraDestacada}</span>
              </button>
            );
          })}
        </div>

        <aside className="mapa-detalle">
          <img
            src={seleccionada.imagen}
            alt={seleccionada.obraDestacada}
            className="mapa-detalle-img"
          />
          <div className="mapa-detalle-body">
            <span className="epoca-tag">
              {seleccionada.disciplina} · {seleccionada.epoca}
            </span>
            <h2>{seleccionada.obraDestacada}</h2>
            <p className="obra-titulo">
              <strong>{seleccionada.estilo}</strong>
              {seleccionada.autor && ` · ${seleccionada.autor}`}
            </p>
            <p className="mapa-coords">
              📍 {seleccionada.ubicacion} ({seleccionada.lat.toFixed(2)}°, {seleccionada.lng.toFixed(2)}°)
            </p>
            <p className="mapa-resumen">{seleccionada.resumen}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${seleccionada.lat},${seleccionada.lng}`}
              target="_blank"
              rel="noreferrer"
              className="btn-desplegable btn-link-mapa"
            >
              Abrir en Google Maps ↗
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}