import { NavLink } from 'react-router-dom';
import { useFavoritos } from '../context/FavoritosContext';

export function Navbar() {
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
        <NavLink to="/quiz" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Quiz
        </NavLink>
        <NavLink to="/favoritos" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Mi Colección ({favoritos.length})
        </NavLink>
      </div>
    </nav>
  );
}