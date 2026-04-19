import { Link, NavLink } from 'react-router-dom';

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="top-nav">
        <Link to="/" className="brand">
          Rugby Union Hub
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>
            Dashboard
          </NavLink>
        </nav>
      </header>
      <main className="main-content">{children}</main>
    </div>
  );
}
