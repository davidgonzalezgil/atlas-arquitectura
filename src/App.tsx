import { useState } from 'react';
import { listaEstilos, type EpocaHistorica } from './data/arquitectura';
import { EstiloCard } from './components/EstiloCard';
import './App.css';

const EPOCAS: ('Todas' | EpocaHistorica)[] = [
  'Todas',
  'Antigüedad',
  'Edad Media',
  'Edad Moderna',
  'Siglo XIX',
  'Siglo XX - XXI',
];

function App() {
  const [filtroEpoca, setFiltroEpoca] = useState<'Todas' | EpocaHistorica>('Todas');

  const estilosFiltrados = filtroEpoca === 'Todas' ? listaEstilos : listaEstilos.filter((item) => item.epoca === filtroEpoca);

  return (
    <div className="contenedor">
      <header className="header">
        <h1>🏛️ Atlas de Historia de la Arquitectura</h1>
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
        {estilosFiltrados.map((estilo) => (
          <EstiloCard key={estilo.id} datos={estilo} />
        ))}
      </main>
    </div>
  );
}

export default App;