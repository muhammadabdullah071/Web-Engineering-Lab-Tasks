export default function HomePage() {
  return (
    <section className="hero">
      <p className="eyebrow">WEB ENGINEERING · QUESTION 3</p>
      <h1>Load the page <span>when it’s needed.</span></h1>
      <p className="lead">
        The About page is split into its own JavaScript chunk and fetched only
        when its route is opened.
      </p>
      <p className="hint">Open DevTools → Network, then select About above.</p>
    </section>
  );
}
