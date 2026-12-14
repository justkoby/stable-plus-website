import { Link } from 'react-router-dom'
import { useTitle } from '../hooks/useTitle'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <section className="wrap" style={{ padding: '80px 0 100px' }}>
      <small>404</small>
      <h1>We can’t find that page</h1>
      <p>The link may be out of date. The homepage still has every service and the visit details.</p>
      <Link className="btn" to="/">Back to the homepage</Link>
    </section>
  )
}
