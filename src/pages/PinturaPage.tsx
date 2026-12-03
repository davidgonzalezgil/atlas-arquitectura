import { useState } from 'react';
import { type EpocaHistorica } from '../data/arquitectura';
import { listaPintura } from '../data/pintura';
import { EstiloCard } from '../components/EstiloCard';

const EPOCAS: ('Todas' | EpocaHistorica)[] = [
  'Todas', 'Antigüedad', 'Edad Media', 'Edad Moderna', 'Siglo XIX', 'Siglo XX - XXI',
];

export function PinturaPage() {
  const [filtroEpoca, setFiltroEpoca] = useState<'Todas' | EpocaHistorica>('Todas');

  const filtrados = filtroEpoca === 'Todas'
    ? listaPintura
    : listaPintura.filter((item) => item.epoca === filtroEpoca);

  return (
    <div className="contenedor">
      <header className="header">
        <h1>🖼️ Historia de la Pintura</h1>
        <p>De las cuevas prehistóricas a las vanguardias del siglo XX</p>
        <div className="filtros">
          {EPOCAS.map((epoca) => (
            <button
              key={epoca}
              className={filtroEpoca === epoca ? 'btn-filtro activo' : 'btn-filtro'}
              onClick={() => setFiltroEpoca(epoca)}
            >
              {epoca}
            </button>
          ))}
        </div>
      </header>

      <main className="grid-estilos">
        {filtrados.map((obra) => (
          <EstiloCard key={obra.id} datos={obra} />
        ))}
      </main>
    </div>
  );
}