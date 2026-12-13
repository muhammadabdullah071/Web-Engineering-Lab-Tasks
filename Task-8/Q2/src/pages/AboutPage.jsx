export default function AboutPage() {
  return (
    <section className="card">
      <p className="eyebrow">ABOUT ROUTELAB</p>
      <h1>Client-side routes with access control.</h1>
      <p>
        Public pages remain available to everyone, while a reusable
        <code> PrivateRoute </code> guards the dashboard.
      </p>
    </section>
  );
}
