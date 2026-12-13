export default function DashboardPage() {
  return (
    <section className="card">
      <p className="eyebrow">PRIVATE AREA</p>
      <h1>Welcome to your dashboard.</h1>
      <p>You are authenticated, so the protected route is available.</p>
      <div className="status-pill"><span /> Signed in</div>
    </section>
  );
}
