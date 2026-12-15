import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatPrice } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';

export default function CheckoutPage() {
  const { items, placeOrder } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 8.95;

  function handlePlaceOrder() {
    setError('');
    try {
      placeOrder();
      navigate('/orders', { replace: true, state: { orderPlaced: true } });
    } catch (orderError) {
      setError(orderError.message);
    }
  }

  return (
    <section className="page-section checkout-page">
      <div className="page-heading">
        <span className="eyebrow">ALMOST YOURS</span>
        <h1>Review & <em>confirm.</em></h1>
        <p>This is a demo checkout. No payment details or real payment are collected.</p>
      </div>
      <div className="checkout-layout">
        <div className="checkout-products">
          <h2>Your selection <span>{items.reduce((count, item) => count + item.quantity, 0)} items</span></h2>
          {items.length === 0 ? (
            <div className="checkout-empty">
              <p>Your bag is empty. Choose something before checkout.</p>
              <Link to="/">Browse the collection →</Link>
            </div>
          ) : items.map((item) => (
            <div className="checkout-item" key={item.id}>
              <img src={item.image} alt="" />
              <div><h3>{item.name}</h3><span>Qty {item.quantity}</span></div>
              <strong>{formatPrice(item.price * item.quantity)}</strong>
            </div>
          ))}
          <div className="payment-disclaimer">
            <span className="payment-icon">✳</span>
            <div><strong>Mock payment</strong><p>Clicking place order creates a local demo order. Nothing will be charged.</p></div>
          </div>
        </div>
        <aside className="order-summary checkout-summary">
          <span className="eyebrow">FINAL DETAILS</span>
          <h2>Order summary</h2>
          <div className="summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</span></div>
          <div className="summary-row summary-total"><span>Total</span><strong>{formatPrice(subtotal + shipping)}</strong></div>
          {error && <p role="alert" className="form-error">{error}</p>}
          <button
            className="primary-button checkout-link"
            onClick={handlePlaceOrder}
            disabled={items.length === 0}
          >
            Place order <span>→</span>
          </button>
          <p className="secure-note">No real payment will be processed.</p>
        </aside>
      </div>
    </section>
  );
}
