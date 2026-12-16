import { Link } from 'react-router-dom'
import { siteConfig } from '../config.js'
import { formatPrice } from '../data/products.js'
import { Arrow } from './Arrow.jsx'

export function ProductCard({ product, eager = false }) {
  return (
    <article className="product-card">
      <Link className="product-card__link" to={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
        <div className="product-card__image-wrap">
          {product.video ? (
            <video className="product-card__image" src={product.video} aria-label={product.alt} autoPlay muted loop playsInline preload="metadata" />
          ) : (
            <img
              className="product-card__image"
              src={product.imageSmall}
              srcSet={`${product.imageSmall} 560w, ${product.image} 1100w`}
              sizes="(max-width: 640px) 47vw, (max-width: 1024px) 30vw, 24vw"
              alt={product.alt}
              width="1100"
              height="1300"
              loading={eager ? 'eager' : 'lazy'}
              fetchPriority={eager ? 'high' : 'auto'}
              decoding="async"
            />
          )}
          {product.badge && <span className="product-card__badge">{product.badge}</span>}
          <span className="product-card__open" aria-hidden="true"><Arrow diagonal /></span>
          <div className="product-card__reveal">
            <span className="eyebrow product-card__brand">{siteConfig.name}</span>
            <p className="product-card__reveal-title">{product.name}</p>
            <p className="product-card__description">{product.description}</p>
            <span className="product-card__reveal-foot">
              <span>{formatPrice(product.price)} <small>USD</small></span>
              <Arrow />
            </span>
          </div>
        </div>
        <div className="product-card__meta">
          <div>
            <h3>{product.name}</h3>
            <p>{product.subcategory || product.category}</p>
          </div>
          <p className="product-card__price">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </article>
  )
}
