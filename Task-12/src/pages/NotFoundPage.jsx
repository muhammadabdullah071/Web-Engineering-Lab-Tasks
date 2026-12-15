import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <span className="eyebrow">404 — NOT FOUND</span>
      <h1>This page wandered<br /><em>somewhere else.</em></h1>
      <Link className="primary-button" to="/">Back to the collection <span>→</span></Link>
    </section>
  );
}
