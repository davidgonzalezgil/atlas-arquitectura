import { useState, useEffect } from 'react';
import type { ObraArte } from '../data/arquitectura';
import { useFavoritos } from '../context/FavoritosContext';

interface Props {
  datos: ObraArte;
  disciplina?: 'Arquitectura' | 'Pintura' | 'Escultura';
}

export function EstiloCard({ datos, disciplina = 'Arquitectura' }: Props) {
  const [mostrarResumen, setMostrarResumen] = useState<boolean>(false);
  const [imagenAmpliada, setImagenAmpliada] = useState<boolean>(false);
  const [reproduciendo, setReproduciendo] = useState<boolean>(false);
  const { toggleFavorito, esFavorito } = useFavoritos();

  const guardado = esFavorito(disciplina, datos.id);

  useEffect(() => {
    return () => {
      if (reproduciendo) {
        window.speechSynthesis.cancel();
      }
    };
  }, [reproduciendo]);

  const alternarAudioguia = () => {
    if (!('speechSynthesis' in window)) {
      alert('Tu navegador no soporta la síntesis de voz.');
      return;
    }

    if (reproduciendo) {
      window.speechSynthesis.cancel();
      setReproduciendo(false);
      return;
    }

    window.speechSynthesis.cancel();
    const textoAudio = `${datos.estilo}. Obra destacada: ${datos.obraDestacada}${
      datos.autor ? `, de ${datos.autor}` : ''
    }, ubicada en ${datos.ubicacion}. ${datos.resumen}`;

    const locucion = new SpeechSynthesisUtterance(textoAudio);
    locucion.lang = 'es-ES';
    locucion.rate = 1;
    locucion.onend = () => setReproduciendo(false);
    locucion.onerror = () => setReproduciendo(false);

    setReproduciendo(true);
    window.speechSynthesis.speak(locucion);
  };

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

          <div className="card-acciones">
            <button
              className="btn-desplegable"
              onClick={() => setMostrarResumen(!mostrarResumen)}
            >
              {mostrarResumen ? 'Ocultar ▲' : 'Ver resumen ▼'}
            </button>
            <button
              className={`btn-audio ${reproduciendo ? 'activo' : ''}`}
              onClick={alternarAudioguia}
              title="Escuchar audioguía"
            >
              {reproduciendo ? '⏹ Parar' : '🔊 Audio'}
            </button>
          </div>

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