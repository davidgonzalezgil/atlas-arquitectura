import { useState } from 'react';
import { listaEstilos, type EpocaHistorica } from '../data/arquitectura';
import { listaPintura } from '../data/pintura';
import { listaEscultura } from '../data/escultura';
import { EstiloCard } from '../components/EstiloCard';

const EPOCAS: EpocaHistorica[] = [
  'Antigüedad',
  'Edad Media',
  'Edad Moderna',
  'Siglo XIX',
  'Siglo XX - XXI',
];

export function CronologiaPage() {
  const [epocaSeleccionada, setEpocaSeleccionada] = useState<EpocaHistorica>('Edad Moderna');

  const arq = listaEstilos.filter((o) => o.epoca === epocaSeleccionada);
  const pin = listaPintura.filter((o) => o.epoca === epocaSeleccionada);
  const esc = listaEscultura.filter((o) => o.epoca === epocaSeleccionada);

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Cronología Comparada</h1>
        <p>Descubre qué se construía, pintaba y esculpía al mismo tiempo en cada etapa</p>
        <div className="filtros">
          {EPOCAS.map((epoca) => (
            <button
              key={epoca}
              className={`btn-filtro ${epocaSeleccionada === epoca ? 'activo' : ''}`}
              onClick={() => setEpocaSeleccionada(epoca)}
            >
              {epoca}
            </button>
          ))}
        </div>
      </header>

      <section className="bloque-cronologia">
        <h2 className="subtitulo-seccion">Arquitectura ({arq.length})</h2>
        <div className="grid-estilos">
          {arq.map((o) => (
            <EstiloCard key={`arq-${o.id}`} datos={o} disciplina="Arquitectura" />
          ))}
        </div>
      </section>

      <section className="bloque-cronologia">
        <h2 className="subtitulo-seccion">Pintura ({pin.length})</h2>
        {pin.length === 0 ? (
          <p className="mensaje-vacio">No hay obras registradas en esta época.</p>
        ) : (
          <div className="grid-estilos">
            {pin.map((o) => (
              <EstiloCard key={`pin-${o.id}`} datos={o} disciplina="Pintura" />
            ))}
          </div>
        )}
      </section>

      <section className="bloque-cronologia">
        <h2 className="subtitulo-seccion">Escultura ({esc.length})</h2>
        {esc.length === 0 ? (
          <p className="mensaje-vacio">No hay obras registradas en esta época.</p>
        ) : (
          <div className="grid-estilos">
            {esc.map((o) => (
              <EstiloCard key={`esc-${o.id}`} datos={o} disciplina="Escultura" />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}