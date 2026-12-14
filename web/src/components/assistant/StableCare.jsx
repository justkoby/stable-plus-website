import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { answerLocally, DEMO_SCENARIOS, suggestionPrompts } from '../../../shared/assistant.js'
import { useBooking } from '../../context/BookingContext'
import { WhatsAppIcon } from '../common/Icons'
import { waUrl } from '../../../shared/messages.js'

const welcome = 'Hello! Welcome to Stable Plus Healthcare. How can I help you today?'

export default function StableCare() {
  const navigate = useNavigate()
  const { openBooking } = useBooking()
  const [menu, setMenu] = useState(false)
  const [chat, setChat] = useState(false)
  const [geminiAvailable, setGeminiAvailable] = useState(false)
  const [useGemini, setUseGemini] = useState(false)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', text: welcome, actions: [] }])
  const threadRef = useRef(null)

  useEffect(() => {
    if (!import.meta.env.DEV) return undefined
    fetch('/api/assistant/status')
      .then((response) => response.json())
      .then((data) => setGeminiAvailable(Boolean(data.gemini)))
      .catch(() => setGeminiAvailable(false))
    return undefined
  }, [])

  useEffect(() => {
    const thread = threadRef.current
    if (thread) thread.scrollTop = thread.scrollHeight
  }, [messages, chat])

  function runActions(action) {
    if (action.kind === 'book') openBooking({ serviceId: action.serviceId, offeringId: action.offeringId })
    if (action.kind === 'route') navigate(action.to)
    if (action.kind === 'link') window.open(action.href, '_blank', 'noopener,noreferrer')
  }

  async function ask(text) {
    const prompt = text.trim()
    if (!prompt || busy) return
    setDraft('')
    setMessages((current) => [...current, { role: 'user', text: prompt }])
    const local = answerLocally(prompt)
    if (!useGemini) {
      setMessages((current) => [...current, { role: 'assistant', text: local.text, actions: local.actions }])
      return
    }
    setBusy(true)
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      })
      if (!response.ok) throw new Error('fallback')
      const data = await response.json()
      setMessages((current) => [...current, {
        role: 'assistant',
        text: data.text,
        actions: data.actions || local.actions,
        demo: true,
      }])
    } catch {
      setMessages((current) => [...current, {
        role: 'assistant',
        text: `${local.text} The development demo is unavailable, so this answer is from the guided assistant.`,
        actions: local.actions,
      }])
    } finally {
      setBusy(false)
    }
  }

  const prompts = useGemini ? DEMO_SCENARIOS.map((item) => item.prompt) : suggestionPrompts()

  return (
    <div className="launcher">
      {chat ? (
        <section className="assist-panel" aria-label="StableCare">
          <button type="button" aria-label="Close StableCare" onClick={() => setChat(false)} style={{ position: 'absolute', marginLeft: 'auto' }}><X /></button>
          <h2>StableCare</h2>
          <p className="assist-note">A guided assistant using approved Stable Plus information. It is not a clinician.</p>
          {geminiAvailable ? (
            <button type="button" className="demo-toggle" onClick={() => setUseGemini((value) => !value)}>
              {useGemini ? 'Development demo on — Gemini. Not for patient use.' : 'Local assistant. Switch to the private Gemini demo.'}
            </button>
          ) : null}
          <div className="thread" ref={threadRef}>
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`bubble${message.role === 'user' ? ' user' : ''}`}>
                {message.text}
                {message.actions?.length ? (
                  <div className="assist-actions" style={{ marginTop: 8 }}>
                    {message.actions.map((action) => (
                      action.kind === 'link' ? (
                        <a key={action.label} href={action.href} target="_blank" rel="noopener noreferrer">{action.label}</a>
                      ) : (
                        <button key={action.label} type="button" onClick={() => runActions(action)}>{action.label}</button>
                      )
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <div className="suggest">
            {prompts.map((prompt) => (
              <button key={prompt} type="button" onClick={() => ask(prompt)}>{prompt}</button>
            ))}
          </div>
          <form className="assist-form" onSubmit={(event) => { event.preventDefault(); ask(draft) }}>
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={useGemini ? 'Fictional question, no personal details' : 'Ask about a service'}
              aria-label="Message StableCare"
              maxLength={400}
            />
            <button className="btn" type="submit" disabled={busy} style={{ padding: '12px 16px' }}>{busy ? '…' : 'Send'}</button>
          </form>
        </section>
      ) : null}
      {menu && !chat ? (
        <div className="assist-panel" style={{ width: 'auto', padding: 12 }}>
          <div className="assist-actions" style={{ flexDirection: 'column' }}>
            <a href={waUrl('Hello Stable Plus Healthcare,\n\nI would like to speak with the team.\n\nThank you.')} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            <button type="button" onClick={() => { setChat(true); setMenu(false) }}>Ask StableCare</button>
          </div>
        </div>
      ) : null}
      <button
        className="wa"
        type="button"
        aria-expanded={menu || chat}
        aria-label={menu || chat ? 'Close contact options' : 'Contact Stable Plus'}
        onClick={() => {
          if (chat) { setChat(false); setMenu(false); return }
          setMenu((value) => !value)
        }}
      >
        {menu || chat ? <X /> : <WhatsAppIcon />}
      </button>
    </div>
  )
}
