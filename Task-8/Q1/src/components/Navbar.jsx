import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
];

export default function Navbar() {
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
      </nav>
    </header>
  );
}
