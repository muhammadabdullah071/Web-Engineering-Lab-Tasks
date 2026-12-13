import { useOptimistic, useState, useTransition } from 'react'
import './App.css'

const initialMessages = [
  { id: 1, text: 'Welcome! Add a message to try an optimistic update.' },
]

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
    <section className="demo-card" aria-labelledby="messages-heading">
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
  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">WEB ENGINEERING LAB · QUESTION 3</p>
        <h1>Make the UI feel instant.</h1>
        <p className="page-description">
          Preview a message immediately, then confirm it or roll it back when the
          simulated request finishes.
        </p>
      </header>
      <MessageDemo />
      <footer className="page-footer">React Fundamentals · CLO-2 / PLO-6</footer>
    </main>
  )
}

export default App
