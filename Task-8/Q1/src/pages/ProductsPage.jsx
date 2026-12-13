const products = [
  { name: 'Route mapping', detail: 'Keep each page at a clear URL.' },
  { name: 'Active navigation', detail: 'See which route is selected.' },
  { name: 'Client-side transitions', detail: 'Move between pages smoothly.' },
];

export default function ProductsPage() {
  return (
    <section>
      <p className="eyebrow">OUR PRODUCTS</p>
      <h1>Small tools for a better route.</h1>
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
