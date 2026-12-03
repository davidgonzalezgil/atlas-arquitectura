import { useState } from 'react';
import { type EpocaHistorica } from '../data/arquitectura';
import { listaEscultura } from '../data/escultura';
import { EstiloCard } from '../components/EstiloCard';

const EPOCAS: ('Todas' | EpocaHistorica)[] = [
  'Todas', 'Antigüedad', 'Edad Media', 'Edad Moderna', 'Siglo XIX', 'Siglo XX - XXI',
];

export function EsculturaPage() {
  const [filtroEpoca, setFiltroEpoca] = useState<'Todas' | EpocaHistorica>('Todas');

  const filtrados = filtroEpoca === 'Todas'
    ? listaEscultura
    : listaEscultura.filter((item) => item.epoca === filtroEpoca);

  return (
    <div className="contenedor">
      <header className="header">
        <h1>🗿 Historia de la Escultura</h1>
        <p>La evolución de la forma, el volumen y el movimiento en tres dimensiones</p>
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