import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { Arrow } from '../components/Arrow.jsx'

export function NotFoundPage() {
  usePageMeta('Page not found — ÉLORA', 'The page you were looking for could not be found. Return to the ÉLORA collection.')
  return (
    <section className="not-found section-pad">
      <p className="eyebrow">404 / Not found</p>
      <h1>Somewhere<br /><em>else entirely.</em></h1>
      <Link className="button button--dark" to="/">Return home <Arrow /></Link>
    </section>
  )
}
