import { useState } from 'react';
import { GLOSARIO_ARTE } from '../data/glosario';

export function GlosarioPage() {
  const [filtro, setFiltro] = useState<string>('');
  const [categoria, setCategoria] = useState<string>('Todas');

  const terminosFiltrados = GLOSARIO_ARTE.filter((item) => {
    const coincideCat = categoria === 'Todas' || item.categoria === categoria;
    const texto = filtro.toLowerCase();
    const coincideTexto =
      item.termino.toLowerCase().includes(texto) ||
      item.definicion.toLowerCase().includes(texto) ||
      item.ejemplo.toLowerCase().includes(texto);
    return coincideCat && coincideTexto;
  });

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Glosario de Términos Artísticos</h1>
        <p>Vocabulario técnico esencial de Arquitectura, Pintura y Escultura</p>

        <div className="panel-filtros">
          <div className="buscador-wrapper">
            <input
              type="search"
              className="input-buscador"
              placeholder="Buscar término (ej. sfumato, arbotante, contrapposto)..."
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
            />
          </div>

          <div className="filtros">
            {['Todas', 'Arquitectura', 'Pintura', 'Escultura'].map((cat) => (
              <button
                key={cat}
                className={`btn-filtro ${categoria === cat ? 'activo' : ''}`}
                onClick={() => setCategoria(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="glosario-grid">
        {terminosFiltrados.map((item) => (
          <article key={item.id} className="glosario-card">
            <span className="epoca-tag">{item.categoria}</span>
            <h3>{item.termino}</h3>
            <p>{item.definicion}</p>
            <div className="glosario-ejemplo">
              <strong>Ejemplo destacado:</strong> {item.ejemplo}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}