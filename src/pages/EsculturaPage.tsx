import { useState } from 'react';
import { listaEscultura } from '../data/escultura';
import type { EpocaHistorica } from '../data/arquitectura';
import { EstiloCard } from '../components/EstiloCard';
import { BarraBusqueda } from '../components/BarraBusqueda';
import { useObrasDisciplina } from '../hooks/useObrasDisciplina';

export function EsculturaPage() {
  const obras = useObrasDisciplina('Escultura', listaEscultura);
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
        <h1>Historia de la Escultura</h1>
        <p>El dominio del volumen, la proporción y el movimiento en piedra y bronce</p>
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
            <EstiloCard key={`${obra.id}-${obra.obraDestacada}`} datos={obra} disciplina="Escultura" />
          ))}
        </div>
      )}
    </div>
  );
}