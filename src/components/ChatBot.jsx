import { useEffect, useRef, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { whatsappLink } from '../config/contact'
import { BOT_GREETING, FALLBACK_ANSWER, QUICK_TOPICS, findTopic } from '../data/chatbotKnowledge'
import '../styles/chatbot.css'

const DEFAULT_WA_MESSAGE = 'Hi, I came from your website and have a question about biomass fuel.'

let nextId = 1
const makeMessage = (from, text, extra = {}) => ({ id: nextId++, from, text, ...extra })

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true" fill="currentColor">
      <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5 9.9 9.9 5.2 16 5.2s11 4.7 11 10.6-4.9 10.6-11 10.6zm6-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.1 1.4 3.3c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
    </svg>
  )
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState(() => [makeMessage('bot', BOT_GREETING)])
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const timerRef = useRef(null)

  // Keep the newest message in view.
  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages, typing, open])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => () => clearTimeout(timerRef.current), [])

  // The WhatsApp message carries the visitor's last question, so the team
  // sees what they were asking about.
  const lastUserText = [...messages].reverse().find((m) => m.from === 'user')?.text

  const reply = (userText, topic) => {
    setMessages((prev) => [...prev, makeMessage('user', userText)])
    setTyping(true)
    clearTimeout(timerRef.current)
    // A short pause so the answer doesn't appear before the eye has
    // registered the question.
    timerRef.current = setTimeout(() => {
      setTyping(false)
      setMessages((prev) => [
        ...prev,
        topic
          ? makeMessage('bot', topic.answer, { link: topic.link, whatsapp: topic.whatsapp })
          : makeMessage('bot', FALLBACK_ANSWER, { whatsapp: `Hi, I have a question: ${userText}` }),
      ])
    }, 450)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    setInput('')
    reply(text, findTopic(text))
  }

  return (
    <div className={`chatbot ${open ? 'is-open' : ''}`}>
      {open && (
        <section className="chatbot-panel" role="dialog" aria-label="Chat with Gayatri Green Energy">
          <header className="chatbot-head">
            <div className="chatbot-avatar" aria-hidden="true">🌾</div>
            <div className="chatbot-title">
              <strong>Gayatri Assistant</strong>
              <span>Usually replies instantly</span>
            </div>
            <button className="chatbot-close" onClick={() => setOpen(false)} aria-label="Close chat">
              ×
            </button>
          </header>

          <div className="chatbot-messages" ref={listRef} aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={`chatbot-msg from-${m.from}`}>
                <p>{m.text}</p>
                {(m.link || m.whatsapp) && (
                  <div className="chatbot-msg-actions">
                    {m.link && (
                      <RouterLink to={m.link.to} onClick={() => setOpen(false)}>
                        {m.link.label} →
                      </RouterLink>
                    )}
                    {m.whatsapp && (
                      <a href={whatsappLink(m.whatsapp)} target="_blank" rel="noopener noreferrer" className="is-wa">
                        Ask on WhatsApp
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="chatbot-msg from-bot chatbot-typing" aria-label="Assistant is typing">
                <span /><span /><span />
              </div>
            )}
          </div>

          <div className="chatbot-chips" aria-label="Suggested topics">
            {QUICK_TOPICS.map((t) => (
              <button key={t.id} type="button" onClick={() => reply(t.label, t)}>
                {t.label}
              </button>
            ))}
          </div>

          <a
            className="chatbot-wa-btn"
            href={whatsappLink(lastUserText ? `Hi, I have a question: ${lastUserText}` : DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon /> Chat with our team on WhatsApp
          </a>

          <form className="chatbot-input" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              aria-label="Your question"
              maxLength={300}
            />
            <button type="submit" aria-label="Send" disabled={!input.trim()}>
              ➤
            </button>
          </form>
        </section>
      )}

      <button
        className="chatbot-launcher"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        {open ? <span className="chatbot-launcher-x">×</span> : <span aria-hidden="true">💬</span>}
      </button>
    </div>
  )
}
