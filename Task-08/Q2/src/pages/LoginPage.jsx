import { Navigate, useLocation, useNavigate } from 'react-router-dom';

export default function LoginPage({ onLogIn, isAuthenticated }) {
  const location = useLocation();
  const navigate = useNavigate();
  const destination = location.state?.from?.pathname || '/dashboard';

  if (isAuthenticated) {
    return <Navigate to={destination} replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    onLogIn();
    navigate(destination, { replace: true });
  }

  return (
    <section className="card login-card">
      <p className="eyebrow">DEMO AUTHENTICATION</p>
      <h1>Sign in to continue.</h1>
      <p>There is no backend in this lab. Submit to set the local auth state.</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email address</label>
        <input id="email" type="email" placeholder="you@example.com" required />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" placeholder="Any password" required />
        <button className="primary-button" type="submit">Sign in</button>
      </form>
    </section>
  );
}
