import { useState, useEffect, type FormEvent, type ChangeEvent } from 'react';
import {
  obtenerObrasAPI,
  crearObraAPI,
  actualizarObraAPI,
  eliminarObraAPI,
  subirImagenAPI,
  loginAdminAPI,
  type ObraBackend,
} from '../services/obrasApi';

export function AdminPage() {
  // Estado de autenticación
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem('atlas_admin_token'));
  const [usuarioLogin, setUsuarioLogin] = useState('');
  const [passwordLogin, setPasswordLogin] = useState('');
  const [errorLogin, setErrorLogin] = useState<string | null>(null);
  const [validandoLogin, setValidandoLogin] = useState(false);

  // Estados del CRUD
  const [obras, setObras] = useState<ObraBackend[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [subiendoImagen, setSubiendoImagen] = useState(false);

  const [disciplina, setDisciplina] = useState<'Arquitectura' | 'Pintura' | 'Escultura'>('Pintura');
  const [estilo, setEstilo] = useState('');
  const [epoca, setEpoca] = useState<ObraBackend['epoca']>('Edad Moderna');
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
    if (!token) return;

    let cancelada = false;
    obtenerObrasAPI()
      .then((data) => {
        if (cancelada) return;
        setError(null);
        setObras(data);
      })
      .catch(() => {
        if (!cancelada) {
          setError('No se pudo conectar con Spring Boot (asegúrate de tenerlo arrancado en el puerto 8080).');
        }
      })
      .finally(() => {
        if (!cancelada) setCargando(false);
      });

    return () => {
      cancelada = true;
    };
  }, [token]);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setValidandoLogin(true);
      setErrorLogin(null);
      const nuevoToken = await loginAdminAPI(usuarioLogin, passwordLogin);
      sessionStorage.setItem('atlas_admin_token', nuevoToken);
      setCargando(true);
      setToken(nuevoToken);
      setUsuarioLogin('');
      setPasswordLogin('');
    } catch {
      setErrorLogin('Usuario o contraseña incorrectos (o servidor Spring Boot apagado).');
    } finally {
      setValidandoLogin(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('atlas_admin_token');
    setToken(null);
  };

  // Pantalla de bloqueo si no está autenticado
  if (!token) {
    return (
      <div className="contenedor">
        <header className="header">
          <h1>Acceso de Conservador / Administrador</h1>
          <p>Introduce tus credenciales para gestionar la base de datos del museo</p>
        </header>

        <form className="quiz-card" style={{ maxWidth: '420px' }} onSubmit={handleLogin}>
          <h2 className="subtitulo-seccion" style={{ textAlign: 'center' }}>
            Iniciar Sesión
          </h2>

          {errorLogin && (
            <p style={{ color: '#962b2b', fontSize: '0.88rem', fontWeight: 600, textAlign: 'center' }}>
              {errorLogin}
            </p>
          )}

          <div style={{ marginBottom: '0.9rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem' }}>
              Usuario
            </label>
            <input
              className="input-buscador"
              style={{ width: '100%', boxSizing: 'border-box' }}
              placeholder="admin"
              value={usuarioLogin}
              onChange={(e) => setUsuarioLogin(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: '1.2rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.3rem' }}>
              Contraseña
            </label>
            <input
              type="password"
              className="input-buscador"
              style={{ width: '100%', boxSizing: 'border-box' }}
              placeholder="••••••••"
              value={passwordLogin}
              onChange={(e) => setPasswordLogin(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-desplegable" disabled={validandoLogin}>
            {validandoLogin ? 'Verificando...' : 'Entrar al Panel'}
          </button>
        </form>
      </div>
    );
  }

  const limpiarFormulario = () => {
    setEditandoId(null);
    setDisciplina('Pintura');
    setEstilo('');
    setEpoca('Edad Moderna');
    setSiglos('');
    setObraDestacada('');
    setAutor('');
    setUbicacion('');
    setImagen('/mona-lisa.jpg');
    setResumen('');
    setCaracteristicasTexto('');
  };

  const iniciarEdicion = (obra: ObraBackend) => {
    setEditandoId(obra.id);
    setDisciplina(obra.disciplina);
    setEstilo(obra.estilo);
    setEpoca(obra.epoca);
    setSiglos(obra.siglos);
    setObraDestacada(obra.obraDestacada);
    setAutor(obra.autor || '');
    setUbicacion(obra.ubicacion);
    setImagen(obra.imagen);
    setResumen(obra.resumen);
    setCaracteristicasTexto(obra.caracteristicas ? obra.caracteristicas.join(', ') : '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSeleccionarArchivo = async (e: ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    try {
      setSubiendoImagen(true);
      const urlSubida = await subirImagenAPI(archivo);
      setImagen(urlSubida);
    } catch {
      alert('No se pudo subir la imagen. Comprueba que Spring Boot está encendido.');
    } finally {
      setSubiendoImagen(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const caracteristicas = caracteristicasTexto
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const payload = {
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
    };

    try {
      if (editandoId !== null) {
        await actualizarObraAPI(editandoId, payload);
      } else {
        await crearObraAPI(payload);
      }
      limpiarFormulario();
      await cargarDatos();
    } catch {
      alert('Error al guardar los cambios en la base de datos.');
    }
  };

  const handleEliminar = async (id: number) => {
    if (!confirm('¿Seguro que quieres eliminar esta obra de MySQL?')) return;
    await eliminarObraAPI(id);
    if (editandoId === id) limpiarFormulario();
    await cargarDatos();
  };

  return (
    <div className="contenedor">
      <header className="header" style={{ position: 'relative' }}>
        <h1>Panel de Administración (Base de Datos MySQL)</h1>
        <p>Gestión completa (CRUD) conectada con Spring Boot</p>
        <button
          type="button"
          className="btn-filtro"
          onClick={handleLogout}
          style={{ marginTop: '0.75rem', borderColor: '#7c2d36', color: '#7c2d36' }}
        >
          Cerrar sesión
        </button>
      </header>

      <div className="comparador-grid">
        <form className="comparador-columna" onSubmit={handleSubmit}>
          <h2 className="subtitulo-seccion">
            {editandoId !== null ? `Editando obra #${editandoId}` : 'Añadir nueva obra'}
          </h2>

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
          <select className="select-obra" value={epoca} onChange={(e) => setEpoca(e.target.value as ObraBackend['epoca'])}>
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

          <div style={{ marginBottom: '0.75rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              Imagen de la obra (subir desde PC o pegar URL)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleSeleccionarArchivo}
              disabled={subiendoImagen}
              style={{ marginBottom: '0.5rem', fontSize: '0.85rem' }}
            />
            {subiendoImagen && <span style={{ fontSize: '0.82rem', color: '#7c2d36' }}> Subiendo imagen...</span>}

            <input
              className="input-buscador"
              style={{ width: '100%', boxSizing: 'border-box' }}
              placeholder="URL de la imagen"
              value={imagen}
              onChange={(e) => setImagen(e.target.value)}
              required
            />

            {imagen && (
              <img
                src={imagen}
                alt="Vista previa"
                style={{
                  width: '100%',
                  height: '130px',
                  objectFit: 'cover',
                  borderRadius: '6px',
                  marginTop: '0.5rem',
                  border: '1px solid #d4d0c5',
                }}
              />
            )}
          </div>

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

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="btn-desplegable" disabled={subiendoImagen}>
              {editandoId !== null ? 'Actualizar en MySQL' : 'Guardar en MySQL'}
            </button>
            {editandoId !== null && (
              <button type="button" className="btn-filtro" onClick={limpiarFormulario}>
                Cancelar
              </button>
            )}
          </div>
        </form>

        <div className="comparador-columna">
          <h2 className="subtitulo-seccion">Obras en Base de Datos ({obras.length})</h2>

          {cargando && <p>Cargando obras desde Spring Boot...</p>}
          {error && <p style={{ color: '#962b2b', fontWeight: 600 }}>{error}</p>}

          {obras.map((obra) => (
            <div key={obra.id} className="fila-comparativa" style={{ alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ flex: 1 }}>
                <span className="epoca-tag" style={{ marginRight: '0.5rem' }}>
                  {obra.disciplina}
                </span>
                <strong>{obra.obraDestacada}</strong>
                <div style={{ fontSize: '0.82rem', color: '#5c5850' }}>
                  {obra.estilo} · {obra.ubicacion}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button
                  type="button"
                  className="btn-filtro"
                  onClick={() => iniciarEdicion(obra)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="btn-filtro"
                  style={{ color: '#962b2b', borderColor: '#962b2b' }}
                  onClick={() => handleEliminar(obra.id)}
                >
                  Borrar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}