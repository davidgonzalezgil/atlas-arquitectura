import type { EpocaHistorica } from '../data/arquitectura';

interface Props {
  busqueda: string;
  setBusqueda: (valor: string) => void;
  epocaActiva: EpocaHistorica | 'Todas';
  setEpocaActiva: (epoca: EpocaHistorica | 'Todas') => void;
  totalResultados: number;
}

const EPOCAS: (EpocaHistorica | 'Todas')[] = [
  'Todas',
  'Antigüedad',
  'Edad Media',
  'Edad Moderna',
  'Siglo XIX',
  'Siglo XX - XXI',
];

export function BarraBusqueda({
  busqueda,
  setBusqueda,
  epocaActiva,
  setEpocaActiva,
  totalResultados,
}: Props) {
  return (
    <div className="panel-filtros">
      <div className="buscador-wrapper">
        <input
          type="search"
          className="input-buscador"
          placeholder="Buscar por estilo, obra, autor o ubicación..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <span className="contador-resultados">
          {totalResultados} {totalResultados === 1 ? 'obra' : 'obras'}
        </span>
      </div>

      <div className="filtros">
        {EPOCAS.map((epoca) => (
          <button
            key={epoca}
            className={`btn-filtro ${epocaActiva === epoca ? 'activo' : ''}`}
            onClick={() => setEpocaActiva(epoca)}
          >
            {epoca}
          </button>
        ))}
      </div>
    </div>
  );
}