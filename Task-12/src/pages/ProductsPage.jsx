import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../data/products.js';

const categories = ['All objects', 'Home', 'Lighting', 'Kitchen', 'Accessories'];

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All objects');
  const [sort, setSort] = useState('featured');

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesQuery =
        !query ||
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(query);
      return (
        matchesQuery &&
        (category === 'All objects' || product.category === category)
      );
    });
    if (sort === 'price-low') return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [search, category, sort]);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> THE NORTHSTAR EDIT — NO. 04</span>
          <h1>Make room<br />for <em>the good</em><br />things.</h1>
          <p>Useful, beautiful objects for the everyday rituals that make a life.</p>
          <a className="hero-cta" href="#collection">Explore the collection <span>↓</span></a>
        </div>
        <div className="hero-art" role="img" aria-label="Warm, sunlit living room with considered home objects">
          <span className="hero-caption">A softer way to live, every day.</span>
          <span className="hero-number">01 / 06</span>
        </div>
        <span className="hero-side-note">OBJECTS WITH INTENTION — EST. 2025</span>
      </section>

      <section className="collection section-wrap" id="collection">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE CONSIDERED COLLECTION</span>
            <h2>Small things, <em>well chosen.</em></h2>
          </div>
          <p>Made to be used. Chosen to be kept.</p>
        </div>
        <div className="catalog-tools">
          <div className="category-list" aria-label="Filter by category">
            {categories.map((item) => (
              <button
                key={item}
                className={`category-button${category === item ? ' active' : ''}`}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="catalog-controls">
            <label className="search-control">
              <span className="sr-only">Search products</span>
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Find something..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search products"
              />
            </label>
            <label className="sort-control">
              <span className="sr-only">Sort products</span>
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
          </div>
        </div>
        <p className="result-count" aria-live="polite">
          {visibleProducts.length} {visibleProducts.length === 1 ? 'object' : 'objects'}
        </p>
        {visibleProducts.length ? (
          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="empty-search">
            <span className="empty-symbol">⌕</span>
            <h3>Nothing found just yet.</h3>
            <p>Try another search or choose a different category.</p>
            <button
              className="outline-button"
              onClick={() => {
                setSearch('');
                setCategory('All objects');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
      <section className="promise-strip">
        <span>01 — Made with intention</span>
        <span>02 — A little less, a lot better</span>
        <span>03 — Here for the long run</span>
      </section>
    </>
  );
}
