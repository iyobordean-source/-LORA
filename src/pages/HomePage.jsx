import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { Arrow } from '../components/Arrow.jsx'
import { ProductCard } from '../components/ProductCard.jsx'
import { FestiveOfferLink } from '../components/FestiveOfferLink.jsx'
import { festiveOffer } from '../data/festiveOffer.js'
import { products } from '../data/products.js'

export function HomePage() {
  usePageMeta('ÉLORA — Quiet luxury. Timeless presence.', 'Discover ÉLORA: a considered collection of handbags shaped by quiet confidence and lasting form.')
  const featured = products.slice(0, 3)

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow hero__kicker"><span className="gold-dot" /> A study in presence</p>
          <h1 id="hero-title">Quiet luxury.<br /><em>Timeless<br className="hero-mobile-break" /> presence.</em></h1>
          <p className="hero__description">Discover refined silhouettes designed to make an impression without saying too much.</p>
          <Link className="button button--dark" to="/collection">Explore collection <Arrow /></Link>
          <FestiveOfferLink className="hero__offer">
            A festive gesture <span>{festiveOffer.discount}% off · {festiveOffer.code}</span>
          </FestiveOfferLink>
          <span className="hero__index">01 <i /> ÉLORA SIGNATURE</span>
        </div>
        <div className="hero__visual">
          <picture>
            <source media="(max-width: 700px)" srcSet="/images/editorial-sm.webp" />
            <img
              className="hero__image"
              src="/images/editorial-lg.webp"
              width="2000"
              height="1600"
              alt="A woman in a camel coat carrying a brown leather shoulder bag on a quiet country path"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div className="hero__image-caption"><span>THE EVERYDAY, ELEVATED</span><span>ÉLORA / 01</span></div>
          <span className="hero__vertical-label" aria-hidden="true">A QUIETER KIND OF STATEMENT</span>
        </div>
        <div className="hero__scroll" aria-hidden="true"><span /> Scroll to discover</div>
      </section>

      <section className="collection-section section-pad" id="collection" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The signature collection</p>
            <h2 id="featured-title">Made to be <em>remembered.</em></h2>
            <FestiveOfferLink className="collection-offer">
              Seasonal offer <span>{festiveOffer.discount}% off with {festiveOffer.code}</span>
            </FestiveOfferLink>
          </div>
          <Link className="text-link" to="/collection">View all pieces <Arrow /></Link>
        </div>
        <div className="product-grid product-grid--featured">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="manifesto" aria-labelledby="manifesto-title">
        <span className="manifesto__ornament" aria-hidden="true">É</span>
        <p className="eyebrow">A point of view</p>
        <h2 id="manifesto-title">Elegance is never<br /><em>in a hurry.</em></h2>
        <p className="manifesto__copy">A study in form, feeling and the beauty of keeping things simple. ÉLORA is made for the moments that become yours.</p>
        <Link className="button button--outline" to="/our-story">Discover our story <Arrow /></Link>
      </section>

      <section className="closing-cta">
        <div><p className="eyebrow">The collection awaits</p><h2>Carry what <em>moves you.</em></h2></div>
        <Link className="round-link" to="/collection" aria-label="Explore the collection"><Arrow diagonal /></Link>
      </section>
    </>
  )
}
