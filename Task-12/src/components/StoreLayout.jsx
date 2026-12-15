import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function StoreLayout() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();

  return (
    <div className="app-shell">
      <div className="announcement">
        Complimentary shipping on orders over $100 <span>·</span> Thoughtfully made, always
      </div>
      <header className="site-header">
        <Link className="wordmark" to="/" aria-label="Northstar home">
          northstar<span>®</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Shop</NavLink>
          {user && <NavLink to="/orders">Orders</NavLink>}
        </nav>
        <div className="header-actions">
          {user ? (
            <button className="text-button account-button" onClick={logout}>
              Sign out
            </button>
          ) : (
            <NavLink className="text-button account-button" to="/login">
              Sign in
            </NavLink>
          )}
          <NavLink className="cart-link" to="/cart" aria-label={`Cart, ${itemCount} items`}>
            Bag <span className="cart-count">{itemCount}</span>
          </NavLink>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <Link className="wordmark footer-mark" to="/">northstar<span>®</span></Link>
        <p>Everyday objects. A little more considered.</p>
        <span>© 2025 Northstar Studio</span>
      </footer>
    </div>
  );
}
