import { useState } from 'react';
import type { ObraArte } from '../data/arquitectura';
import { useFavoritos } from '../context/FavoritosContext';

interface Props {
  datos: ObraArte;
  disciplina?: 'Arquitectura' | 'Pintura' | 'Escultura';
}

export function EstiloCard({ datos, disciplina = 'Arquitectura' }: Props) {
  const [mostrarResumen, setMostrarResumen] = useState<boolean>(false);
  const [imagenAmpliada, setImagenAmpliada] = useState<boolean>(false);
  const { toggleFavorito, esFavorito } = useFavoritos();

  const guardado = esFavorito(disciplina, datos.id);

  return (
    <>
      <div className="card">
        <div className="card-img-wrapper">
          <img
            src={datos.imagen}
            alt={datos.obraDestacada}
            className="card-img"
            onClick={() => setImagenAmpliada(true)}
            title="Haz clic para ampliar la imagen"
          />
          <button
            className={`btn-favorito ${guardado ? 'guardado' : ''}`}
            onClick={() => toggleFavorito(disciplina, datos.id)}
            title={guardado ? 'Quitar de Mi Colección' : 'Guardar en Mi Colección'}
          >
            {guardado ? '★ Guardada' : '☆ Guardar'}
          </button>
        </div>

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

      {imagenAmpliada && (
        <div className="modal-fondo" onClick={() => setImagenAmpliada(false)}>
          <div className="modal-contenido" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-cerrar"
              onClick={() => setImagenAmpliada(false)}
              aria-label="Cerrar imagen"
            >
              ✕
            </button>
            <img
              src={datos.imagen}
              alt={datos.obraDestacada}
              className="modal-img"
            />
            <div className="modal-pie">
              <h3>{datos.obraDestacada}</h3>
              <p>
                {datos.estilo}
                {datos.autor && ` · ${datos.autor}`} ({datos.ubicacion})
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}