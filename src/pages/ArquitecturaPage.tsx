import { useState } from 'react';
import { listaEstilos, type EpocaHistorica } from '../data/arquitectura';
import { EstiloCard } from '../components/EstiloCard';

const EPOCAS: ('Todas' | EpocaHistorica)[] = [ 'Todas', 'Antigüedad', 'Edad Media', 'Edad Moderna', 'Siglo XIX', 'Siglo XX - XXI']

export function ArquitecturaPage() {
  const [filtroEpoca, setFiltroEpoca] = useState<'Todas' | EpocaHistorica>('Todas');

  const filtrados = filtroEpoca === 'Todas'?listaEstilos:listaEstilos.filter((item) => item.epoca === filtroEpoca);

  return (
    <div className="contenedor">
      <header className="header">
        <h1>🏛️ Historia de la Arquitectura</h1>
        <p>Un recorrido desde el megalitismo hasta la arquitectura contemporánea</p>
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