export default function HomePage() {
  return (
    <section className="hero">
      <p className="eyebrow">WEB ENGINEERING · QUESTION 1</p>
      <h1>One app. Three routes. <span>No reloads.</span></h1>
      <p className="lead">
        Use the navigation above to move between pages with React Router.
        The address bar updates while the application stays loaded.
      </p>
      <div className="route-preview" aria-label="Available routes">
        <code>/</code><span>Home</span>
        <code>/about</code><span>About</span>
        <code>/products</code><span>Products</span>
      </div>
    </section>
  );
}
