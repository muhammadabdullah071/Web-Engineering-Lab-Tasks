import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="hero">
      <p className="eyebrow">WEB ENGINEERING · QUESTION 2</p>
      <h1>Your dashboard, <span>behind a guard.</span></h1>
      <p className="lead">
        Visit the dashboard while signed out to see the route guard redirect
        you to login. This demo uses React state for authentication.
      </p>
      <Link className="primary-link" to="/dashboard">Try the dashboard</Link>
    </section>
  );
}
