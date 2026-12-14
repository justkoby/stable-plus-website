import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, House, MessageCircle } from 'lucide-react'
import { useTitle } from '../hooks/useTitle'

export default function NotFound() {
  useTitle('Page not found')

  useEffect(() => {
    const meta = document.querySelector('meta[name="robots"]')
    if (!meta) return undefined
    const previous = meta.getAttribute('content')
    meta.setAttribute('content', 'noindex')
    return () => {
      if (previous == null) meta.removeAttribute('content')
      else meta.setAttribute('content', previous)
    }
  }, [])

  return (
    <section className="not-found">
      <div className="not-found-mark" aria-hidden="true">
        <span className="not-found-glow" />
        <p className="not-found-code">
          404
          <svg className="not-found-ecg" viewBox="0 0 640 100" fill="none">
            <path d="M4 68H248l16-14 20 36 18-72 16 50H636" stroke="#96d644" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </p>
      </div>
      <p className="not-found-kicker">Page not found</p>
      <h1>Let&apos;s get you back on track.</h1>
      <p className="not-found-copy">The page you&apos;re looking for may have moved or is no longer available. We&apos;re still here to help you.</p>
      <div className="not-found-actions">
        <Link className="btn" to="/"><House aria-hidden="true" /> Back to homepage</Link>
        <Link className="not-found-ghost" to="/services">Explore our services <ArrowRight aria-hidden="true" /></Link>
        <button type="button" className="not-found-chat" onClick={() => window.dispatchEvent(new CustomEvent('stablecare:open'))}>
          <MessageCircle aria-hidden="true" /> Need help? Chat with us
        </button>
      </div>
      <p className="not-found-sign">Your health. Our everyday commitment.</p>
    </section>
  )
}
