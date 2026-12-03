import { NavLink } from 'react-router-dom';

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">Historia del Arte</div>
      <div className="navbar-links">
        <NavLink to="/" className="nav-link">
          Arquitectura
        </NavLink>
        <NavLink to="/pintura" className="nav-link">
          Pintura
        </NavLink>
        <NavLink to="/escultura" className="nav-link">
          Escultura
        </NavLink>
      </div>
    </nav>
  );
}