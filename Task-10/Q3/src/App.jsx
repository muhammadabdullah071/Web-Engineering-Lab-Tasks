import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount, reset } from "./features/counter/counterSlice.js";
import { fetchProducts } from "./features/products/productsSlice.js";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function App() {
  const dispatch = useDispatch();
  const counter = useSelector((state) => state.counter.value);
  const { items, status, error } = useSelector((state) => state.products);
  const [amount, setAmount] = useState("5");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  function addCustomAmount(event) {
    event.preventDefault();
    const parsedAmount = Number(amount);
    if (Number.isInteger(parsedAmount) && parsedAmount > 0) {
      dispatch(incrementByAmount(parsedAmount));
    }
  }

  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Statecraft home">
          <span className="brand-mark">S</span>
          statecraft <span className="brand-divider">/</span> Redux lab
        </a>
        <span className="topbar-note"><span className="live-dot" /> STATIC API CONNECTED</span>
      </header>

      <section className="content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">QUESTION 03 · ASYNC THUNK</p>
            <h1>State, in sync.</h1>
            <p className="intro">A Redux-powered counter and catalog, with loading and error states handled in one place.</p>
          </div>
          <span className="dataset-badge">LOCAL JSON API</span>
        </div>

        <div className="dashboard-grid">
          <section className="panel counter-panel" aria-label="Redux counter">
            <div className="panel-heading">
              <div><p className="panel-kicker">INTERACTIVE STATE</p><h2>Counter</h2></div>
              <span className="state-tag">SLICE</span>
            </div>
            <div className="counter-display" aria-live="polite">{counter}</div>
            <div className="counter-actions">
              <button className="step-button" type="button" onClick={() => dispatch(decrement())} aria-label="Decrement counter">−</button>
              <button className="step-button step-button--primary" type="button" onClick={() => dispatch(increment())} aria-label="Increment counter">+</button>
            </div>
            <form className="custom-increment" onSubmit={addCustomAmount}>
              <label htmlFor="increment-amount">Add a custom amount</label>
              <div className="input-row">
                <input id="increment-amount" type="number" min="1" step="1" value={amount} onChange={(event) => setAmount(event.target.value)} />
                <button type="submit">Add <span aria-hidden="true">→</span></button>
              </div>
            </form>
            <button className="reset-button" type="button" onClick={() => dispatch(reset())}>Reset counter</button>
          </section>

          <section className="panel products-panel" aria-label="Product catalog">
            <div className="panel-heading products-heading">
              <div><p className="panel-kicker">FETCHED WITH CREATEASYNCTHUNK</p><h2>Product catalog</h2></div>
              {status === "succeeded" && <span className="record-count">{items.length} items</span>}
            </div>

            {status === "loading" && (
              <div className="state-message" role="status">
                <span className="spinner" />
                <div><strong>Loading products</strong><p>Fetching the local static dataset…</p></div>
              </div>
            )}
            {status === "failed" && (
              <div className="state-message error-message" role="alert">
                <span className="error-mark">!</span>
                <div><strong>Couldn’t load the catalog</strong><p>{error}</p>
                  <button className="retry-button" type="button" onClick={() => dispatch(fetchProducts())}>Try again</button>
                </div>
              </div>
            )}
            {status === "succeeded" && items.length === 0 && (
              <div className="empty-message">No products were returned by the static API.</div>
            )}
            {status === "succeeded" && items.length > 0 && (
              <div className="product-list">
                {items.map((product) => (
                  <article className="product-row" key={product.id}>
                    <div className="product-mark" aria-hidden="true">{String(product.id).slice(-2)}</div>
                    <div className="product-details">
                      <strong>{product.name}</strong>
                      <span>{product.category}</span>
                    </div>
                    <div className="product-price">
                      <strong>{currency.format(product.price)}</strong>
                      <span className={product.inStock ? "stock stock--available" : "stock stock--out"}>
                        <span className="stock-dot" />{product.inStock ? "In stock" : "Sold out"}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="source-note"><span className="source-indicator" /> Source: <code>public/products.json</code></div>
          </section>
        </div>

        <footer>STATE MANAGEMENT <span>/</span> REDUX TOOLKIT <span>/</span> STATIC API</footer>
      </section>
    </main>
  );
}
