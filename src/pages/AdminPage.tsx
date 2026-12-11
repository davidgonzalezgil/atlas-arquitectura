import { useState, useEffect, type SubmitEvent } from 'react';
import {
  obtenerObrasAPI,
  crearObraAPI,
  eliminarObraAPI,
  type ObraBackend,
} from '../services/obrasApi';

export function AdminPage() {
  const [obras, setObras] = useState<ObraBackend[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [disciplina, setDisciplina] = useState<'Arquitectura' | 'Pintura' | 'Escultura'>('Pintura');
  const [estilo, setEstilo] = useState('');
  const [epoca, setEpoca] = useState('Edad Moderna');
  const [siglos, setSiglos] = useState('');
  const [obraDestacada, setObraDestacada] = useState('');
  const [autor, setAutor] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [imagen, setImagen] = useState('/mona-lisa.jpg');
  const [resumen, setResumen] = useState('');
  const [caracteristicasTexto, setCaracteristicasTexto] = useState('');

  const cargarDatos = async () => {
    try {
      setCargando(true);
      setError(null);
      const data = await obtenerObrasAPI();
      setObras(data);
    } catch {
      setError('No se pudo conectar con Spring Boot (asegúrate de tenerlo arrancado en el puerto 8080).');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const caracteristicas = caracteristicasTexto
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    try {
      await crearObraAPI({
        disciplina,
        estilo,
        epoca,
        siglos,
        obraDestacada,
        autor,
        ubicacion,
        imagen,
        resumen,
        caracteristicas,
      });

      setEstilo('');
      setSiglos('');
      setObraDestacada('');
      setAutor('');
      setUbicacion('');
      setResumen('');
      setCaracteristicasTexto('');
      await cargarDatos();
    } catch {
      alert('Error al guardar la obra en la base de datos.');
    }
  };

  const handleEliminar = async (id: number) => {
    if (!confirm('¿Seguro que quieres eliminar esta obra de MySQL?')) return;
    await eliminarObraAPI(id);
    await cargarDatos();
  };

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Panel de Administración (Base de Datos MySQL)</h1>
        <p>Alta, consulta y borrado de obras conectadas con Spring Boot</p>
      </header>

      <div className="comparador-grid">
        <form className="comparador-columna" onSubmit={handleSubmit}>
          <h2 className="subtitulo-seccion">Añadir nueva obra</h2>

          <label>Disciplina</label>
          <select
            className="select-obra"
            value={disciplina}
            onChange={(e) => setDisciplina(e.target.value as 'Arquitectura' | 'Pintura' | 'Escultura')}
          >
            <option value="Arquitectura">Arquitectura</option>
            <option value="Pintura">Pintura</option>
            <option value="Escultura">Escultura</option>
          </select>

          <label>Época</label>
          <select className="select-obra" value={epoca} onChange={(e) => setEpoca(e.target.value)}>
            <option value="Antigüedad">Antigüedad</option>
            <option value="Edad Media">Edad Media</option>
            <option value="Edad Moderna">Edad Moderna</option>
            <option value="Siglo XIX">Siglo XIX</option>
            <option value="Siglo XX - XXI">Siglo XX - XXI</option>
          </select>

          <input
            className="input-buscador"
            style={{ width: '100%', marginBottom: '0.75rem', boxSizing: 'border-box' }}
            placeholder="Estilo (ej. Surrealismo)"
            value={estilo}
            onChange={(e) => setEstilo(e.target.value)}
            required
          />

          <input
            className="input-buscador"
            style={{ width: '100%', marginBottom: '0.75rem', boxSizing: 'border-box' }}
            placeholder="Obra destacada (ej. La persistencia de la memoria)"
            value={obraDestacada}
            onChange={(e) => setObraDestacada(e.target.value)}
            required
          />

          <input
            className="input-buscador"
            style={{ width: '100%', marginBottom: '0.75rem', boxSizing: 'border-box' }}
            placeholder="Autor (ej. Salvador Dalí)"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
          />

          <input
            className="input-buscador"
            style={{ width: '100%', marginBottom: '0.75rem', boxSizing: 'border-box' }}
            placeholder="Año o siglos (ej. 1931)"
            value={siglos}
            onChange={(e) => setSiglos(e.target.value)}
            required
          />

          <input
            className="input-buscador"
            style={{ width: '100%', marginBottom: '0.75rem', boxSizing: 'border-box' }}
            placeholder="Ubicación (ej. MoMA, Nueva York)"
            value={ubicacion}
            onChange={(e) => setUbicacion(e.target.value)}
            required
          />

          <input
            className="input-buscador"
            style={{ width: '100%', marginBottom: '0.75rem', boxSizing: 'border-box' }}
            placeholder="Ruta imagen en /public (ej. /relojes.jpg)"
            value={imagen}
            onChange={(e) => setImagen(e.target.value)}
            required
          />

          <textarea
            className="input-buscador"
            style={{ width: '100%', marginBottom: '0.75rem', boxSizing: 'border-box', minHeight: '80px' }}
            placeholder="Resumen histórico y artístico..."
            value={resumen}
            onChange={(e) => setResumen(e.target.value)}
            required
          />

          <input
            className="input-buscador"
            style={{ width: '100%', marginBottom: '1rem', boxSizing: 'border-box' }}
            placeholder="Características separadas por comas (ej. Onirismo, Óleo, Simbolismo)"
            value={caracteristicasTexto}
            onChange={(e) => setCaracteristicasTexto(e.target.value)}
          />

          <button type="submit" className="btn-desplegable">
            Guardar en MySQL
          </button>
        </form>

        <div className="comparador-columna">
          <h2 className="subtitulo-seccion">Obras en Base de Datos ({obras.length})</h2>

          {cargando && <p>Cargando obras desde Spring Boot...</p>}
          {error && <p style={{ color: '#962b2b', fontWeight: 600 }}>{error}</p>}

          {obras.map((obra) => (
            <div key={obra.id} className="fila-comparativa" style={{ alignItems: 'center' }}>
              <div>
                <span className="epoca-tag" style={{ marginRight: '0.5rem' }}>
                  {obra.disciplina}
                </span>
                <strong>{obra.obraDestacada}</strong>
                <div style={{ fontSize: '0.82rem', color: '#5c5850' }}>
                  {obra.estilo} · {obra.ubicacion}
                </div>
              </div>
              <button
                className="btn-filtro"
                style={{ color: '#962b2b', borderColor: '#962b2b' }}
                onClick={() => handleEliminar(obra.id)}
              >
                Borrar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}