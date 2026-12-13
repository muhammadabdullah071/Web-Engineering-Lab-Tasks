const products = [
  { name: 'Smaller initial load', detail: 'Keep unused page code out of the first bundle.' },
  { name: 'On-demand chunks', detail: 'Fetch route code when a visitor needs it.' },
  { name: 'Clear loading state', detail: 'Show feedback while the page is downloaded.' },
];

export default function ProductsPage() {
  return (
    <section>
      <p className="eyebrow">OUR PRODUCTS</p>
      <h1>A lighter way to load pages.</h1>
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
