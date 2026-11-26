import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { Arrow } from '../components/Arrow.jsx'

export function StoryPage() {
  usePageMeta('Our Story — ÉLORA', 'Learn about ÉLORA’s point of view: refined silhouettes, considered simplicity and quiet confidence.')

  return (
    <article className="story-page">
      <section className="story-intro section-pad" aria-labelledby="story-title">
        <p className="eyebrow"><span className="gold-dot" /> The ÉLORA point of view</p>
        <h1 id="story-title">An art of <em>less.</em></h1>
        <p className="story-intro__lead">A shape that feels considered. A presence that never needs to insist.</p>
      </section>
      <section className="story-feature">
        <div className="story-feature__image"><img src="/images/editorial-lg.webp" alt="A quiet fashion moment with a leather shoulder bag carried on a country path" width="2000" height="1600" loading="lazy" /></div>
        <div className="story-feature__copy">
          <span className="story-feature__number">01 / 03</span>
          <p className="eyebrow">Our starting point</p>
          <h2>For the things<br />you <em>carry with you.</em></h2>
          <p>ÉLORA is a study in form, feeling and the beauty of keeping things simple. We believe the everyday deserves a little more thought — and that true elegance speaks softly.</p>
          <span className="gold-rule" />
        </div>
      </section>
      <section className="story-note section-pad">
        <span className="story-note__mark">É</span>
        <p className="eyebrow">The ÉLORA signature</p>
        <h2>Thoughtfully <em>unspoken.</em></h2>
        <p>Refined silhouettes. A sense of ease. Pieces that feel entirely your own.</p>
        <Link className="button button--dark" to="/collection">Explore the collection <Arrow /></Link>
      </section>
    </article>
  )
}
