import { useState } from 'react';
import { formatPrice } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product, index }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className={`product-card tone-${product.tone}`}>
      <div className="product-image-wrap">
        <img
          className="product-image"
          src={product.image}
          alt={product.name}
          loading={index > 2 ? 'lazy' : 'eager'}
        />
        <span className="product-category">{product.category}</span>
      </div>
      <div className="product-info">
        <div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <span className="product-price">{formatPrice(product.price)}</span>
      </div>
      <button className={`add-button${added ? ' is-added' : ''}`} onClick={handleAdd}>
        {added ? 'Added to bag ✓' : 'Add to bag'}
        <span aria-hidden="true">{added ? '' : '+'}</span>
      </button>
    </article>
  );
}
