import { Link, useLocation } from 'react-router-dom';
import { formatPrice } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';

export default function OrdersPage() {
  const { orders } = useCart();
  const location = useLocation();

  return (
    <section className="page-section orders-page">
      {location.state?.orderPlaced && (
        <div className="success-banner" role="status">
          <span>✓</span> Order placed successfully — your bag is now clear.
        </div>
      )}
      <div className="page-heading">
        <span className="eyebrow">YOUR NORTHSTAR ACCOUNT</span>
        <h1>Good things, <em>on their way.</em></h1>
      </div>
      {orders.length === 0 ? (
        <div className="empty-cart orders-empty">
          <span className="empty-symbol">✳</span>
          <h2>Your story starts with a first order.</h2>
          <p>We'll keep your orders together, right here.</p>
          <Link className="primary-button" to="/">Explore the collection <span>→</span></Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-card-heading">
                <div><span className="eyebrow">ORDER {order.id}</span><p>{new Date(order.createdAt).toLocaleDateString()}</p></div>
                <span className="order-status"><span />{order.status}</span>
              </div>
              <div className="order-card-items">
                {order.items.map((item) => (
                  <div className="order-product" key={item.id}>
                    <img src={item.image} alt="" />
                    <span>{item.name} <small>× {item.quantity}</small></span>
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                  </div>
                ))}
              </div>
              <div className="order-card-total"><span>Order total</span><strong>{formatPrice(order.total)}</strong></div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
