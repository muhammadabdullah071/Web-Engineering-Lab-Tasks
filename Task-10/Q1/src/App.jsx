import { useSelector } from "react-redux";

export default function App() {
  const isReady = useSelector((state) => state.workspace.ready);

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
        <p className="eyebrow">QUESTION 01 · STORE SETUP</p>
        <h1>One store.<br />A shared source of truth.</h1>
        <p className="intro">
          The Redux store is configured once, then made available to the entire
          React tree through the Provider.
        </p>

        <section className="store-card" aria-label="Redux connection status">
          <div className="card-topline">
            <span className="status-dot" />
            <span>APPLICATION STATE</span>
            <span className="connected-badge">{isReady ? "CONNECTED" : "OFFLINE"}</span>
          </div>
          <div className="store-body">
            <div className="store-icon" aria-hidden="true">01</div>
            <div>
              <h2>Redux Provider is active</h2>
              <p>This component reads the centralized store with <code>useSelector</code>.</p>
            </div>
          </div>
          <div className="store-footer">
            <span>STORE</span><code>src/store/store.js</code>
            <span className="footer-separator">·</span>
            <span>CONFIGURED WITH</span><code>configureStore</code>
          </div>
        </section>

        <footer>FOUNDATIONS <span>/</span> REDUX TOOLKIT</footer>
      </section>
    </main>
  );
}
