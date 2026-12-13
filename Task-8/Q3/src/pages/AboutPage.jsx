const highlights = [
  'React.lazy() defers the page module import.',
  'Suspense displays a fallback while the module loads.',
  'Vite emits a separate chunk for this route.',
];

export default function AboutPage() {
  return (
    <section className="card">
      <p className="eyebrow">LAZY-LOADED ROUTE</p>
      <h1>This page arrived on demand.</h1>
      <p>
        Because About is dynamically imported, the browser can skip its code
        until you visit <code>/about</code>.
      </p>
      <ul className="feature-list">
        {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
      </ul>
    </section>
  );
}
