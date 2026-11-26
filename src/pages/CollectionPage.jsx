import { useMemo, useState } from 'react'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { ProductCard } from '../components/ProductCard.jsx'
import { categories, products } from '../data/products.js'

export function CollectionPage() {
  usePageMeta('The Collection — ÉLORA', 'Explore the ÉLORA handbag collection, a considered edit of refined everyday silhouettes.')
  const [category, setCategory] = useState('All bags')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory = category === 'All bags' || product.category === category
      const matchesQuery = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query.toLowerCase().trim())
      return matchesCategory && matchesQuery
    })
    if (sort === 'price-low') return filtered.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') return filtered.sort((a, b) => b.price - a.price)
    return filtered
  }, [category, query, sort])

  return (
    <section className="catalogue-page section-pad" aria-labelledby="catalogue-title">
      <div className="catalogue-intro">
        <p className="eyebrow"><span className="gold-dot" /> ÉLORA / THE COLLECTION</p>
        <h1 id="catalogue-title">The art of <em>carrying.</em></h1>
        <p>Considered shapes. A quieter kind of statement.</p>
      </div>
      <div className="catalogue-tools">
        <div className="filter-list" role="group" aria-label="Filter by bag category">
          {categories.map((item) => (
            <button className={`filter-chip ${category === item ? 'is-selected' : ''}`} key={item} onClick={() => setCategory(item)} aria-pressed={category === item}>
              {item === 'Tote Bags' ? 'Totes' : item === 'Shoulder Bags' ? 'Shoulder' : item === 'Handheld Bags' ? 'Handheld' : item === 'Mini Bags' ? 'Mini' : item === 'Clutch Bags' ? 'Clutches' : item}
            </button>
          ))}
        </div>
        <div className="catalogue-controls">
          <label className="catalogue-search">
            <span className="visually-hidden">Search collection</span>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.4" /><path d="m13.2 13.2 4.1 4.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pieces" />
          </label>
          <label className="catalogue-sort">
            <span className="visually-hidden">Sort products</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </label>
        </div>
      </div>
      <div className="catalogue-result-line"><span>{visibleProducts.length} {visibleProducts.length === 1 ? 'piece' : 'pieces'}</span><span>Designed for the everyday, considered.</span></div>
      {visibleProducts.length > 0 ? (
        <div className="product-grid product-grid--catalogue">
          {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="empty-state"><p className="eyebrow">No pieces found</p><h2>Try another search.</h2><button className="text-link" onClick={() => { setQuery(''); setCategory('All bags') }}>Clear filters</button></div>
      )}
    </section>
  )
}
