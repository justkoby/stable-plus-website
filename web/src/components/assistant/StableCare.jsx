import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUp, HeartPulse, Plus, RotateCcw, X } from 'lucide-react'
import { answerLocally, DEMO_SCENARIOS, suggestionPrompts } from '../../../shared/assistant.js'
import { useBooking } from '../../context/BookingContext'
import { WhatsAppIcon } from '../common/Icons'
import { waUrl } from '../../../shared/messages.js'

const welcome = 'Hello! Welcome to Stable Plus Healthcare. How can I help you today?'

function Typing() {
  return (
    <div className="bubble" aria-label="StableCare is replying">
      <span className="typing"><i /><i /><i /></span>
    </div>
  )
}

export default function StableCare() {
  const navigate = useNavigate()
  const location = useLocation()
  const { openBooking } = useBooking()
  const [menu, setMenu] = useState(false)
  const [chat, setChat] = useState(false)
  const [geminiAvailable, setGeminiAvailable] = useState(false)
  const [useGemini, setUseGemini] = useState(false)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [quick, setQuick] = useState(false)
  const [composerActive, setComposerActive] = useState(false)
  const [topic, setTopic] = useState({ serviceId: '', offeringId: '' })
  const [sheet, setSheet] = useState(null)
  const [messages, setMessages] = useState([{ role: 'assistant', text: welcome, actions: [] }])
  const threadRef = useRef(null)
  const scrollLock = useRef(0)
  const pathRef = useRef(location.pathname)

  const started = messages.some((message) => message.role === 'user')
  const showWelcome = !started && !composerActive && !draft
  const prompts = useGemini ? DEMO_SCENARIOS.map((item) => item.prompt) : suggestionPrompts()

  useEffect(() => {
    function open() {
      setMenu(false)
      setChat(true)
    }
    window.addEventListener('stablecare:open', open)
    return () => window.removeEventListener('stablecare:open', open)
  }, [])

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
    if (!thread) return
    thread.scrollTo({ top: thread.scrollHeight, behavior: 'auto' })
  }, [messages, busy, chat, showWelcome])

  useEffect(() => {
    if (pathRef.current === location.pathname) return
    pathRef.current = location.pathname
    if (chat) scrollLock.current = 0
  }, [location.pathname, chat])

  useEffect(() => {
    if (!chat) {
      setSheet(null)
      return undefined
    }
    const root = document.documentElement
    scrollLock.current = window.scrollY
    root.dataset.scrollLock = '1'
    const body = document.body
    body.style.position = 'fixed'
    body.style.top = `-${scrollLock.current}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'

    const query = window.matchMedia('(max-width: 740px)')
    function frame() {
      const viewport = window.visualViewport
      if (!query.matches || !viewport) {
        setSheet(null)
        return
      }
      const keyboard = window.innerHeight - viewport.height - viewport.offsetTop > 80
      setSheet(keyboard
        ? { top: `${viewport.offsetTop}px`, height: `${viewport.height}px`, bottom: 'auto' }
        : null)
    }
    frame()
    query.addEventListener('change', frame)
    window.visualViewport?.addEventListener('resize', frame)
    window.visualViewport?.addEventListener('scroll', frame)
    return () => {
      query.removeEventListener('change', frame)
      window.visualViewport?.removeEventListener('resize', frame)
      window.visualViewport?.removeEventListener('scroll', frame)
      body.style.position = ''
      body.style.top = ''
      body.style.left = ''
      body.style.right = ''
      body.style.width = ''
      delete root.dataset.scrollLock
      window.scrollTo({ top: scrollLock.current, left: 0, behavior: 'auto' })
    }
  }, [chat])

  function applyTopic(result) {
    setTopic((current) => ({
      serviceId: result?.serviceId || current.serviceId,
      offeringId: result?.serviceId ? (result.offeringId || '') : current.offeringId,
      intent: result?.intent || current.intent,
    }))
  }

  function remember(result) {
    applyTopic(result)
    setMessages((current) => [...current, {
      role: 'assistant',
      text: result.text,
      actions: result.actions || [],
      card: result.card || null,
    }])
  }

  function runActions(action) {
    if (action.kind === 'book') openBooking({ serviceId: action.serviceId, offeringId: action.offeringId })
    if (action.kind === 'route') navigate(action.to)
    if (action.kind === 'link') window.open(action.href, '_blank', 'noopener,noreferrer')
  }

  async function ask(text) {
    const prompt = text.trim()
    if (!prompt || busy) return
    setDraft('')
    setQuick(false)
    setComposerActive(true)
    setMessages((current) => [...current, { role: 'user', text: prompt }])
    const local = answerLocally(prompt, topic)
    if (!useGemini) {
      remember(local)
      return
    }
    setBusy(true)
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, context: topic }),
      })
      if (!response.ok) throw new Error('fallback')
      const data = await response.json()
      applyTopic(local)
      setMessages((current) => [...current, {
        role: 'assistant',
        text: data.text,
        actions: (data.actions || local.actions || []).slice(0, 3),
        card: local.card || null,
      }])
    } catch {
      remember({
        ...local,
        text: `${local.text} The development demo is unavailable, so this answer is from the guided assistant.`,
      })
    } finally {
      setBusy(false)
    }
  }

  function resetChat() {
    setMessages([{ role: 'assistant', text: welcome, actions: [] }])
    setTopic({ serviceId: '', offeringId: '', intent: '' })
    setDraft('')
    setQuick(false)
    setComposerActive(false)
    setBusy(false)
  }

  return (
    <div className={`launcher${chat ? ' chat-open' : ''}`}>
      {chat ? (
        <section className={`assist-panel${sheet ? ' sheet' : ''}`} style={sheet || undefined} aria-label="StableCare">
          <div className="assist-head">
            <span className="assist-avatar" aria-hidden="true"><HeartPulse /></span>
            <div className="grow">
              <h2>StableCare</h2>
              <p className="assist-note">Approved centre information. Not a clinician.</p>
            </div>
            <button type="button" aria-label="Start a new conversation" onClick={resetChat}><RotateCcw /></button>
            <button type="button" aria-label="Close StableCare" onClick={() => { setChat(false); setMenu(false) }}><X /></button>
          </div>
          {geminiAvailable ? (
            <button type="button" className="demo-toggle" onClick={() => setUseGemini((value) => !value)}>
              {useGemini ? 'Development demo on — Gemini. Not for patient use.' : 'Local assistant. Switch to the private Gemini demo.'}
            </button>
          ) : null}
          <div className="thread" ref={threadRef}>
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`bubble${message.role === 'user' ? ' user' : ''}`}>
                {message.text}
                {message.card ? (
                  <Link className="assist-card" to={message.card.path}>
                    <img src={message.card.image} alt="" />
                    <span>
                      <strong>{message.card.name}</strong>
                      {message.card.line}
                    </span>
                  </Link>
                ) : null}
                {message.actions?.length ? (
                  <div className="assist-actions">
                    {message.actions.slice(0, 3).map((action) => (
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
            {busy ? <Typing /> : null}
          </div>
          <div className={`suggest${showWelcome ? '' : ' collapsed'}`}>
            <div className="suggest-inner">
              {prompts.map((prompt) => (
                <button key={prompt} type="button" onClick={() => ask(prompt)}>{prompt}</button>
              ))}
            </div>
          </div>
          {quick ? (
            <div className="quick-pop">
              {prompts.map((prompt) => (
                <button key={prompt} type="button" onClick={() => ask(prompt)}>{prompt}</button>
              ))}
            </div>
          ) : null}
          <form className="assist-form" onSubmit={(event) => { event.preventDefault(); ask(draft) }}>
            <button className="assist-plus" type="button" aria-expanded={quick} aria-label="Suggested questions" onClick={() => setQuick((value) => !value)}>
              <Plus />
            </button>
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onFocus={() => setComposerActive(true)}
              placeholder={useGemini ? 'Fictional question, no personal details' : 'Ask about a service'}
              aria-label="Message StableCare"
              maxLength={400}
              enterKeyHint="send"
            />
            <button className="assist-send" type="submit" disabled={busy || !draft.trim()} aria-label="Send">
              <ArrowUp />
            </button>
          </form>
        </section>
      ) : null}
      {menu && !chat ? (
        <div className="assist-panel" style={{ width: 'auto', height: 'auto', maxHeight: 'none', padding: 12 }}>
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
