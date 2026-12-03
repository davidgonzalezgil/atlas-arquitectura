import { useState } from 'react';
import type { ObraArte } from '../data/arquitectura';

interface Props {
  datos: ObraArte;
}

export function EstiloCard({ datos }: Props) {
  const [mostrarResumen, setMostrarResumen] = useState<boolean>(false);

  return (
    <div className="card">
      <img src={datos.imagen} alt={datos.obraDestacada} className="card-img" />

      <div className="card-body">
        <span className="epoca-tag">
          {datos.epoca} · {datos.siglos}
        </span>
        <h2>{datos.estilo}</h2>
        <p className="obra-titulo">
          <strong>Obra clave:</strong> {datos.obraDestacada}
          {datos.autor && <> · <em>{datos.autor}</em></>} ({datos.ubicacion})
        </p>

        <button
          className="btn-desplegable"
          onClick={() => setMostrarResumen(!mostrarResumen)}
        >
          {mostrarResumen ? 'Ocultar resumen ▲' : 'Ver resumen ▼'}
        </button>

        {mostrarResumen && (
          <div className="desplegable-contenido">
            <p>{datos.resumen}</p>
            <h4>Características principales:</h4>
            <ul>
              {datos.caracteristicas.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}