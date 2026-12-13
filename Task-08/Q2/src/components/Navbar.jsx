import { NavLink, useNavigate } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/dashboard', label: 'Dashboard' },
];

export default function Navbar({ isAuthenticated, onLogOut }) {
  const navigate = useNavigate();

  function handleLogOut() {
    onLogOut();
    navigate('/login');
  }

  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="RouteLab home">
        <span className="brand-mark">R</span>
        <span>RouteLab</span>
      </NavLink>
      <nav className="navigation" aria-label="Main navigation">
        {links.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive ? 'navigation-link active' : 'navigation-link'
            }
          >
            {label}
          </NavLink>
        ))}
        {isAuthenticated ? (
          <button className="auth-button" type="button" onClick={handleLogOut}>
            Log out
          </button>
        ) : (
          <NavLink className="auth-button" to="/login">
            Log in
          </NavLink>
        )}
      </nav>
    </header>
  );
}
