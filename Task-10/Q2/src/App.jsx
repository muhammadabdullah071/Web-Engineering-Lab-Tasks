import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount, reset } from "./features/counter/counterSlice.js";

export default function App() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState("5");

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
        <span className="topbar-note">WEB ENGINEERING · TASK 10</span>
      </header>

      <section className="content">
        <p className="eyebrow">QUESTION 02 · COUNTER SLICE</p>
        <h1>Small actions.<br />One reliable state.</h1>
        <p className="intro">
          Update the shared counter with Redux actions. Every button dispatches
          an action handled by the counter slice.
        </p>

        <section className="counter-card" aria-label="Redux counter">
          <div className="card-topline">
            <span className="status-dot" />
            <span>COUNTER VALUE</span>
            <span className="connected-badge">REDUX STATE</span>
          </div>
          <div className="counter-display" aria-live="polite">{value}</div>
          <div className="counter-actions">
            <button className="step-button" type="button" onClick={() => dispatch(decrement())} aria-label="Decrement counter">−</button>
            <button className="step-button step-button--primary" type="button" onClick={() => dispatch(increment())} aria-label="Increment counter">+</button>
          </div>
          <form className="custom-increment" onSubmit={addCustomAmount}>
            <label htmlFor="increment-amount">Add a custom amount</label>
            <div className="input-row">
              <input
                id="increment-amount"
                type="number"
                min="1"
                step="1"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
              <button type="submit">Add amount <span aria-hidden="true">→</span></button>
            </div>
          </form>
          <div className="card-bottom">
            <span>Actions: <code>increment</code> <code>decrement</code> <code>incrementByAmount</code></span>
            <button className="reset-button" type="button" onClick={() => dispatch(reset())}>Reset counter</button>
          </div>
        </section>

        <footer>STATE MANAGEMENT <span>/</span> REDUX TOOLKIT</footer>
      </section>
    </main>
  );
}
