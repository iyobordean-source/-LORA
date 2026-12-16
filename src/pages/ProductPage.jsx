import { Link, useParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { Arrow } from '../components/Arrow.jsx'
import { ProductCard } from '../components/ProductCard.jsx'
import { siteConfig, whatsappLink } from '../config.js'
import { formatPrice, products } from '../data/products.js'

export function ProductPage() {
  const { slug } = useParams()
  const product = products.find((item) => item.slug === slug)
  usePageMeta(product ? `${product.name} — ÉLORA` : 'Piece not found — ÉLORA', product ? `${product.name} by ÉLORA. ${product.description}` : 'Return to the ÉLORA collection.')

  if (!product) {
    return (
      <section className="not-found section-pad">
        <p className="eyebrow">The page has moved</p>
        <h1>This piece is<br /><em>not here.</em></h1>
        <Link className="button button--dark" to="/collection">Return to the collection <Arrow /></Link>
      </section>
    )
  }

  const message = `Hello, I'm interested in the ${siteConfig.name} ${product.category.toLowerCase()} piece ${product.name} (${formatPrice(product.price)} USD). Could you please share its availability and details?`
  const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 3)

  return (
    <>
      <section className="product-detail section-pad" aria-labelledby="product-title">
        <div className="product-detail__breadcrumbs"><Link to="/collection">The collection</Link><span>/</span><span>{product.name}</span></div>
        <div className="product-detail__layout">
          <div className="product-detail__visual">
            {product.video ? (
              <video src={product.video} aria-label={product.alt} autoPlay muted loop playsInline controls preload="metadata" />
            ) : (
              <img
                src={product.imageSmall}
                srcSet={`${product.imageSmall} 560w, ${product.image} 1100w`}
                sizes="(max-width: 760px) 100vw, 55vw"
                alt={product.alt}
                width="1100"
                height="1300"
                fetchPriority="high"
                decoding="async"
              />
            )}
            <span className="product-detail__image-label">ÉLORA / {product.category.toUpperCase()}</span>
          </div>
          <div className="product-detail__copy">
            <p className="eyebrow"><span className="gold-dot" /> {product.category} / {product.subcategory}</p>
            <h1 id="product-title">{product.name}</h1>
            <p className="product-detail__price">{formatPrice(product.price)} <span>USD</span></p>
            <div className="thin-rule" />
            <p className="product-detail__description">{product.description}</p>
            <p className="product-detail__availability">For current availability, sizing or finish options and further details, please enquire with our team.</p>
            <a className="button button--dark product-detail__cta" href={whatsappLink(message)} target="_blank" rel="noreferrer">
              Enquire on WhatsApp <Arrow diagonal />
            </a>
            <p className="product-detail__note">A personal note, just a message away.</p>
            <div className="product-detail__details">
              <details open>
                <summary>About this piece <span>+</span></summary>
                <p>{product.description}</p>
              </details>
              <details>
                <summary>Availability & enquiries <span>+</span></summary>
                <p>Contact ÉLORA on WhatsApp for current availability and any additional information about this {product.category.toLowerCase()} piece.</p>
              </details>
            </div>
          </div>
        </div>
      </section>
      <section className="related-section section-pad" aria-labelledby="related-title">
        <div className="section-heading section-heading--compact"><div><p className="eyebrow">More from ÉLORA</p><h2 id="related-title">You may also <em>love.</em></h2></div><Link className="text-link" to="/collection">View all pieces <Arrow /></Link></div>
        <div className="product-grid product-grid--featured">{relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}</div>
      </section>
    </>
  )
}
