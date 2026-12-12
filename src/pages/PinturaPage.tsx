import { useState } from 'react';
import { listaPintura } from '../data/pintura';
import type { EpocaHistorica } from '../data/arquitectura';
import { EstiloCard } from '../components/EstiloCard';
import { BarraBusqueda } from '../components/BarraBusqueda';
import { useObrasDisciplina } from '../hooks/useObrasDisciplina';

export function PinturaPage() {
  const obras = useObrasDisciplina('Pintura', listaPintura);
  const [epocaActiva, setEpocaActiva] = useState<EpocaHistorica | 'Todas'>('Todas');
  const [busqueda, setBusqueda] = useState<string>('');

  const obrasFiltradas = obras.filter((obra) => {
    const coincideEpoca = epocaActiva === 'Todas' || obra.epoca === epocaActiva;
    const texto = busqueda.toLowerCase();
    const coincideTexto =
      obra.estilo.toLowerCase().includes(texto) ||
      obra.obraDestacada.toLowerCase().includes(texto) ||
      obra.ubicacion.toLowerCase().includes(texto) ||
      (obra.autor && obra.autor.toLowerCase().includes(texto));
    return coincideEpoca && coincideTexto;
  });

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Historia de la Pintura</h1>
        <p>Evolución del color, la luz y la perspectiva a través de los siglos</p>
        <BarraBusqueda
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          epocaActiva={epocaActiva}
          setEpocaActiva={setEpocaActiva}
          totalResultados={obrasFiltradas.length}
        />
      </header>

      {obrasFiltradas.length === 0 ? (
        <p className="mensaje-vacio">No se encontraron obras con esos filtros.</p>
      ) : (
        <div className="grid-estilos">
          {obrasFiltradas.map((obra) => (
            <EstiloCard key={`${obra.id}-${obra.obraDestacada}`} datos={obra} disciplina="Pintura" />
          ))}
        </div>
      )}
    </div>
  );
}