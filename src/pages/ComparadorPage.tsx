import { useState, useMemo } from 'react';
import { listaEstilos, type ObraArte } from '../data/arquitectura';
import { listaPintura } from '../data/pintura';
import { listaEscultura } from '../data/escultura';

interface ObraConDisciplina extends ObraArte {
  clave: string;
  disciplina: string;
}

export function ComparadorPage() {
  const catalogo = useMemo<ObraConDisciplina[]>(
    () => [
      ...listaEstilos.map((o) => ({ ...o, clave: `Arq-${o.id}`, disciplina: 'Arquitectura' })),
      ...listaPintura.map((o) => ({ ...o, clave: `Pin-${o.id}`, disciplina: 'Pintura' })),
      ...listaEscultura.map((o) => ({ ...o, clave: `Esc-${o.id}`, disciplina: 'Escultura' })),
    ],
    []
  );

  const [claveA, setClaveA] = useState<string>('Esc-5'); // El David
  const [claveB, setClaveB] = useState<string>('Esc-6'); // Apolo y Dafne

  const obraA = catalogo.find((o) => o.clave === claveA) || catalogo[0];
  const obraB = catalogo.find((o) => o.clave === claveB) || catalogo[1];

  const renderColumna = (
    obra: ObraConDisciplina,
    valorSelect: string,
    onChangeSelect: (val: string) => void
  ) => (
    <div className="comparador-columna">
      <select
        className="select-obra"
        value={valorSelect}
        onChange={(e) => onChangeSelect(e.target.value)}
      >
        {catalogo.map((item) => (
          <option key={item.clave} value={item.clave}>
            [{item.disciplina}] {item.obraDestacada} ({item.estilo})
          </option>
        ))}
      </select>

      <img src={obra.imagen} alt={obra.obraDestacada} className="comparador-img" />

      <div className="comparador-datos">
        <span className="epoca-tag">
          {obra.disciplina} · {obra.epoca}
        </span>
        <h2>{obra.obraDestacada}</h2>

        <div className="fila-comparativa">
          <strong>Estilo:</strong> <span>{obra.estilo}</span>
        </div>
        <div className="fila-comparativa">
          <strong>Cronología:</strong> <span>{obra.siglos}</span>
        </div>
        <div className="fila-comparativa">
          <strong>Autor:</strong> <span>{obra.autor || 'Anónimo / Colectivo'}</span>
        </div>
        <div className="fila-comparativa">
          <strong>Ubicación:</strong> <span>{obra.ubicacion}</span>
        </div>

        <p className="comparador-resumen">{obra.resumen}</p>

        <h4>Rasgos clave:</h4>
        <ul>
          {obra.caracteristicas.map((c, idx) => (
            <li key={idx}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Comparador de Obras</h1>
        <p>Enfrenta dos obras de cualquier época o disciplina para analizar sus diferencias</p>
      </header>

      <div className="comparador-grid">
        {renderColumna(obraA, claveA, setClaveA)}
        {renderColumna(obraB, claveB, setClaveB)}
      </div>
    </div>
  );
}