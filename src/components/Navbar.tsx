import { NavLink } from 'react-router-dom';
import { useFavoritos } from '../context/FavoritosContext';

interface Props {
  modoNoche: boolean;
  setModoNoche: (valor: boolean) => void;
}

export function Navbar({ modoNoche, setModoNoche }: Props) {
  const { favoritos } = useFavoritos();

  return (
    <nav className="navbar">
      <div className="navbar-brand">Historia del Arte</div>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Arquitectura
        </NavLink>
        <NavLink to="/pintura" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Pintura
        </NavLink>
        <NavLink to="/escultura" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Escultura
        </NavLink>
        <NavLink to="/cronologia" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Cronología
        </NavLink>
        <NavLink to="/comparador" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Comparador
        </NavLink>
        <NavLink to="/mapa" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Mapa
        </NavLink>
        <NavLink to="/glosario" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Glosario
        </NavLink>
        <NavLink to="/quiz" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Quiz
        </NavLink>
        <NavLink to="/favoritos" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Mi Colección ({favoritos.length})
        </NavLink>
        <button
          className="btn-tema"
          onClick={() => setModoNoche(!modoNoche)}
          title="Cambiar iluminación de sala"
        >
          {modoNoche ? '☀️ Sala Día' : '🌙 Sala Noche'}
        </button>
      </div>
    </nav>
  );
}