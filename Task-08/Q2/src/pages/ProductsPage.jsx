const products = [
  { name: 'Route mapping', detail: 'Keep each page at a clear URL.' },
  { name: 'Access control', detail: 'Guard pages that need sign-in.' },
  { name: 'Redirects', detail: 'Send visitors to the right next step.' },
];

export default function ProductsPage() {
  return (
    <section>
      <p className="eyebrow">OUR PRODUCTS</p>
      <h1>Routes with a little more control.</h1>
      <div className="product-grid">
        {products.map((product) => (
          <article className="card product-card" key={product.name}>
            <span className="product-icon" aria-hidden="true">✦</span>
            <h2>{product.name}</h2>
            <p>{product.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
