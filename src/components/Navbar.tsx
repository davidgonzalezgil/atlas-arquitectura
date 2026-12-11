import { NavLink } from 'react-router-dom';

interface NavbarProps {
  modoNoche: boolean;
  setModoNoche: (val: boolean) => void;
}

export function Navbar({ modoNoche, setModoNoche }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          Atlas de Arte
        </NavLink>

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
            Favoritos
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Admin BD
          </NavLink>

          <button
            type="button"
            className="btn-filtro"
            onClick={() => setModoNoche(!modoNoche)}
            title="Cambiar tema"
          >
            {modoNoche ? '☀️ Día' : '🌙 Noche'}
          </button>
        </div>
      </div>
    </nav>
  );
}