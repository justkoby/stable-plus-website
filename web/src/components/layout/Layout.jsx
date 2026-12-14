import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

const positions = new Map()

export default function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const navigationType = useNavigationType()
  const first = useRef(true)

  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  useLayoutEffect(() => {
    const key = location.key
    function save() {
      if (document.documentElement.dataset.scrollLock === '1') return
      positions.set(key, window.scrollY)
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => {
      save()
      window.removeEventListener('scroll', save)
    }
  }, [location.key])

  useLayoutEffect(() => {
    const opening = first.current
    first.current = false
    const hash = location.hash
    const id = hash.length > 1 ? decodeURIComponent(hash.slice(1)) : ''
    const target = id ? document.getElementById(id) : null

    if (navigationType === 'POP' && !opening && positions.has(location.key)) {
      window.scrollTo({ top: positions.get(location.key), left: 0, behavior: 'auto' })
      return
    }
    if (target) {
      const smooth = !opening && navigationType !== 'POP'
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
      return
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname, location.hash, location.key, navigationType])

  useEffect(() => {
    function onClick(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest('a[href^="#"]')
      if (!link) return
      const href = link.getAttribute('href')
      if (!href || href === '#') return
      const id = decodeURIComponent(href.slice(1))
      if (!document.getElementById(id)) return
      event.preventDefault()
      navigate({ hash: href }, { preventScrollReset: true })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navigate])

  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <Header />
      <main id="content">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
