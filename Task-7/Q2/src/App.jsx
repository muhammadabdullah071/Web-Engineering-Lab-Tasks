import { useRef, useState } from 'react'
import './App.css'

function FocusForm() {
  const inputRef = useRef(null)
  const [isFocused, setIsFocused] = useState(false)

  function focusInput() {
    inputRef.current?.focus()
  }

  return (
    <section className="demo-card" aria-labelledby="focus-heading">
      <div className="card-heading">
        <span className="step-number">02</span>
        <div>
          <p className="eyebrow">useRef</p>
          <h2 id="focus-heading">Input focus</h2>
        </div>
      </div>

      <label className="field-label" htmlFor="focus-input">
        Your text
      </label>
      <input
        ref={inputRef}
        id="focus-input"
        className="text-input"
        type="text"
        placeholder="Click the button to focus here"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />

      <button type="button" className="button button-primary focus-button" onClick={focusInput}>
        Focus Input
      </button>

      <p className="focus-status" aria-live="polite">
        {isFocused ? 'Input is focused. Start typing!' : 'Input is not focused.'}
      </p>
      <p className="card-note">
        The ref points directly to the input element; changing it does not trigger a render.
      </p>
    </section>
  )
}

function App() {
  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">WEB ENGINEERING LAB · QUESTION 2</p>
        <h1>Reach the DOM directly.</h1>
        <p className="page-description">
          Keep an input element in a ref and move focus to it on demand.
        </p>
      </header>
      <FocusForm />
      <footer className="page-footer">React Fundamentals · CLO-2 / PLO-6</footer>
    </main>
  )
}

export default App
