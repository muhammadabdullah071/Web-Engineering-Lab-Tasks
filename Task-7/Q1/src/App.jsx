import { useEffect, useOptimistic, useRef, useState, useTransition } from 'react'
import './App.css'

const initialMessages = [
  { id: 1, text: 'Welcome! Add a message to try an optimistic update.' },
]

function CounterDemo({ count, setCount }) {
  return (
    <section className="demo-card" aria-labelledby="counter-heading">
      <div className="card-heading">
        <span className="step-number">01</span>
        <div>
          <p className="eyebrow">useState + useEffect</p>
          <h2 id="counter-heading">Counter</h2>
        </div>
      </div>

      <p className="count-value" aria-live="polite" aria-atomic="true">
        {count}
      </p>
      <p className="count-caption">Current count</p>

      <div className="button-row">
        <button
          type="button"
          className="button button-secondary"
          onClick={() => setCount((value) => value - 1)}
        >
          Decrement
        </button>
        <button
          type="button"
          className="button button-primary"
          onClick={() => setCount((value) => value + 1)}
        >
          Increment
        </button>
        <button
          type="button"
          className="button button-quiet"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>

      <p className="card-note">
        The effect updates the browser tab title and logs each count change.
      </p>
    </section>
  )
}

function FocusDemo() {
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

      <button
        type="button"
        className="button button-primary focus-button"
        onClick={focusInput}
      >
        Focus Input
      </button>

      <p className="focus-status" aria-live="polite">
        {isFocused ? 'Input is focused. Start typing!' : 'Input is not focused.'}
      </p>
      <p className="card-note">
        The ref points directly to the input element; changing it does not
        trigger a render.
      </p>
    </section>
  )
}

function MessageDemo() {
  const [messages, setMessages] = useState(initialMessages)
  const [draft, setDraft] = useState('')
  const [requestMode, setRequestMode] = useState('success')
  const [result, setResult] = useState(null)
  const [isPending, startTransition] = useTransition()
  const [visibleMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (currentMessages, newMessage) =>
      currentMessages.some((message) => message.id === newMessage.id)
        ? currentMessages
        : [...currentMessages, { ...newMessage, pending: true }],
  )

  function handleSubmit(event) {
    event.preventDefault()
    const text = draft.trim()

    if (!text || isPending) {
      return
    }

    const message = { id: Date.now(), text }
    setDraft('')
    setResult(null)

    startTransition(async () => {
      addOptimisticMessage(message)
      await new Promise((resolve) => window.setTimeout(resolve, 1200))

      if (requestMode === 'failure') {
        setResult({
          type: 'error',
          text: 'Request failed. The optimistic message was rolled back.',
        })
        return
      }

      setMessages((currentMessages) => [...currentMessages, message])
      setResult({
        type: 'success',
        text: 'Saved. The optimistic message is now confirmed.',
      })
    })
  }

  return (
    <section className="demo-card message-demo" aria-labelledby="messages-heading">
      <div className="card-heading">
        <span className="step-number">03</span>
        <div>
          <p className="eyebrow">useOptimistic</p>
          <h2 id="messages-heading">Quick messages</h2>
        </div>
      </div>

      <form className="message-form" onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="message-input">
          Message
        </label>
        <div className="composer-row">
          <input
            id="message-input"
            className="text-input"
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Write something..."
            disabled={isPending}
          />
          <button
            type="submit"
            className="button button-primary"
            disabled={isPending || !draft.trim()}
          >
            {isPending ? 'Sending...' : 'Send'}
          </button>
        </div>

        <label className="field-label outcome-label" htmlFor="request-outcome">
          Simulated request outcome
        </label>
        <select
          id="request-outcome"
          className="text-input outcome-select"
          value={requestMode}
          onChange={(event) => setRequestMode(event.target.value)}
          disabled={isPending}
        >
          <option value="success">Success (save message)</option>
          <option value="failure">Failure (roll back message)</option>
        </select>
      </form>

      <div className="message-list" aria-live="polite" aria-busy={isPending}>
        {visibleMessages.map((message) => (
          <article className="message-item" key={message.id}>
            <p>{message.text}</p>
            {message.pending && <span className="pending-badge">Sending</span>}
          </article>
        ))}
      </div>

      <p className="request-status" aria-live="polite">
        {isPending
          ? 'Saving the message...'
          : result
            ? 'Request complete.'
            : 'Choose an outcome, then send a message.'}
      </p>
      {result && !isPending && (
        <p className={`result-detail result-${result.type}`}>{result.text}</p>
      )}
      <p className="card-note">
        The message appears immediately. After 1.2 seconds it is saved or removed
        if the simulated request fails.
      </p>
    </section>
  )
}

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = `React Lab · Counter: ${count}`
    console.log(`Counter updated: ${count}`)
  }, [count])

  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">WEB ENGINEERING LAB · TASK 7</p>
        <h1>React Fundamentals Lab</h1>
        <p className="page-description">
          Explore state, refs, and optimistic updates together in one interactive
          workspace.
        </p>
      </header>

      <div className="demo-grid">
        <CounterDemo count={count} setCount={setCount} />
        <FocusDemo />
        <MessageDemo />
      </div>

      <footer className="page-footer">CLO-2 / PLO-6 · React 19</footer>
    </main>
  )
}

export default App
