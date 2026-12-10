import { useState, useMemo } from 'react';
import { listaEstilos, type ObraArte } from '../data/arquitectura';
import { listaPintura } from '../data/pintura';
import { listaEscultura } from '../data/escultura';
import { useProgreso } from '../context/ProgresoContext';

interface Pregunta {
  obra: ObraArte;
  opciones: string[];
}

export function QuizPage() {
  const { registrarResultadoQuiz } = useProgreso();

  const todasLasObras = useMemo(
    () => [...listaEstilos, ...listaPintura, ...listaEscultura],
    []
  );

  const generarPreguntas = (): Pregunta[] => {
    const mezcladas = [...todasLasObras].sort(() => Math.random() - 0.5).slice(0, 8);
    const estilosUnicos = Array.from(new Set(todasLasObras.map((o) => o.estilo)));

    return mezcladas.map((obra) => {
      const distractores = estilosUnicos
        .filter((e) => e !== obra.estilo)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const opciones = [...distractores, obra.estilo].sort(() => Math.random() - 0.5);
      return { obra, opciones };
    });
  };

  const [preguntas, setPreguntas] = useState<Pregunta[]>(() => generarPreguntas());
  const [indice, setIndice] = useState<number>(0);
  const [seleccionada, setSeleccionada] = useState<string | null>(null);
  const [aciertos, setAciertos] = useState<number>(0);
  const [terminado, setTerminado] = useState<boolean>(false);

  const actual = preguntas[indice];

  const responder = (opcion: string) => {
    if (seleccionada) return;
    setSeleccionada(opcion);
    if (opcion === actual.obra.estilo) {
      setAciertos((prev) => prev + 1);
    }
  };

  const siguiente = () => {
    if (indice + 1 < preguntas.length) {
      setIndice((prev) => prev + 1);
      setSeleccionada(null);
    } else {
      registrarResultadoQuiz(aciertos);
      setTerminado(true);
    }
  };

  const reiniciar = () => {
    setPreguntas(generarPreguntas());
    setIndice(0);
    setSeleccionada(null);
    setAciertos(0);
    setTerminado(false);
  };

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Desafío de Historia del Arte</h1>
        <p>Identifica el estilo artístico de cada obra</p>
      </header>

      {terminado ? (
        <div className="quiz-card quiz-resultado">
          <h2>Resultado final</h2>
          <p className="quiz-puntuacion">
            Has acertado <strong>{aciertos}</strong> de <strong>{preguntas.length}</strong> preguntas
          </p>
          <button className="btn-desplegable" onClick={reiniciar}>
            Volver a jugar
          </button>
        </div>
      ) : (
        <div className="quiz-card">
          <div className="quiz-progreso">
            <span>Pregunta {indice + 1} de {preguntas.length}</span>
            <span>Aciertos: {aciertos}</span>
          </div>

          <img
            src={actual.obra.imagen}
            alt="Obra a adivinar"
            className="quiz-img"
          />

          <p className="quiz-pista">
            <strong>Obra:</strong> {actual.obra.obraDestacada} ({actual.obra.ubicacion})
          </p>

          <div className="quiz-opciones">
            {actual.opciones.map((opcion) => {
              let clase = 'btn-opcion';
              if (seleccionada) {
                if (opcion === actual.obra.estilo) clase += ' correcta';
                else if (opcion === seleccionada) clase += ' incorrecta';
              }
              return (
                <button
                  key={opcion}
                  className={clase}
                  onClick={() => responder(opcion)}
                  disabled={!!seleccionada}
                >
                  {opcion}
                </button>
              );
            })}
          </div>

          {seleccionada && (
            <button className="btn-desplegable" style={{ marginTop: '1.2rem' }} onClick={siguiente}>
              {indice + 1 < preguntas.length ? 'Siguiente pregunta →' : 'Ver resultado'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}