import { Link } from 'react-router-dom';
import { formatPrice } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart } = useCart();
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <section className="page-section cart-page">
      <div className="page-heading">
        <span className="eyebrow">YOUR NORTHSTAR BAG</span>
        <h1>A few good <em>things.</em></h1>
      </div>
      {items.length === 0 ? (
        <div className="empty-cart">
          <span className="empty-symbol">○</span>
          <h2>Your bag is taking a breather.</h2>
          <p>Find something lovely for your everyday.</p>
          <Link className="primary-button" to="/">Explore the collection <span>→</span></Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-detail">
                  <span className="eyebrow">{item.category}</span>
                  <h2>{item.name}</h2>
                  <span>{formatPrice(item.price)}</span>
                  <button className="remove-button" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
                <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                  <button
                    aria-label={`Decrease ${item.name} quantity`}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >−</button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button
                    aria-label={`Increase ${item.name} quantity`}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >+</button>
                </div>
                <strong className="cart-line-total">{formatPrice(item.price * item.quantity)}</strong>
              </article>
            ))}
          </div>
          <aside className="order-summary">
            <span className="eyebrow">A QUICK RECAP</span>
            <h2>Order summary</h2>
            <div className="summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{subtotal >= 100 ? 'Complimentary' : '$8.95'}</span></div>
            <p className="shipping-note">
              {subtotal >= 100 ? 'You unlocked complimentary shipping.' : `${formatPrice(100 - subtotal)} away from complimentary shipping.`}
            </p>
            <div className="summary-row summary-total">
              <span>Total</span>
              <strong>{formatPrice(subtotal + (subtotal >= 100 ? 0 : 8.95))}</strong>
            </div>
            <Link className="primary-button checkout-link" to="/checkout">
              Continue to checkout <span>→</span>
            </Link>
            <Link className="continue-shopping" to="/">← Keep exploring</Link>
            <p className="secure-note">Secure checkout · Mock payment only</p>
          </aside>
        </div>
      )}
    </section>
  );
}
