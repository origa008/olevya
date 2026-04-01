import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductBySlug } from '../data/products'
import { useCart } from '../context/CartContext'

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const product = useMemo(() => (slug ? getProductBySlug(slug) : undefined), [slug])
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)

  if (!product) {
    return (
      <div className="section-light" style={{ padding: '4rem var(--pad-x)' }}>
        <div className="inner">
          <p style={{ fontWeight: 300 }}>Product not found.</p>
          <Link to="/shop" className="text-link" style={{ display: 'inline-block', marginTop: '1rem' }}>
            Back to shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="section-light" style={{ padding: 'clamp(2rem, 5vw, 3rem) 0 clamp(3rem, 8vw, 5rem)' }}>
      <div
        className="inner detail-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(1.5rem, 4vw, 3rem)',
          alignItems: 'start',
        }}
      >
        <div style={{ borderRadius: 'var(--radius-card)', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.06)' }}>
          <img src={product.image} alt="" style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover' }} />
        </div>

        <div>
          <p style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-light-muted)', marginBottom: '0.75rem' }}>
            olevya
          </p>
          <h1
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 200,
              marginBottom: '0.75rem',
              color: 'var(--color-text-light)',
              lineHeight: 1.1,
            }}
          >
            {product.name}
          </h1>
          <p style={{ fontSize: '1.1rem', fontWeight: 300, marginBottom: '1.25rem' }}>${product.price}</p>
          <p style={{ fontSize: '0.95rem', fontWeight: 300, color: 'var(--color-text-light-muted)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <label style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-light-muted)' }}>
              Qty
            </label>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              style={{
                width: 72,
                padding: '0.5rem 0.65rem',
                borderRadius: 'var(--radius-card)',
                border: '1px solid rgba(0,0,0,0.15)',
                fontFamily: 'inherit',
                fontWeight: 300,
              }}
            />
          </div>

          <button
            type="button"
            className="btn-pill btn-pill--dark"
            onClick={() => addItem(product, qty)}
            style={{ border: 'none', marginBottom: '1.5rem' }}
          >
            Add to bag
          </button>

          <div style={{ fontSize: '0.82rem', fontWeight: 300, color: 'var(--color-text-light-muted)', lineHeight: 1.65 }}>
            <p style={{ margin: '0 0 0.5rem', fontWeight: 400, color: 'var(--color-text-light)' }}>Ingredients</p>
            <p style={{ margin: 0 }}>{product.ingredients}</p>
          </div>

          <Link to="/shop" className="text-link" style={{ display: 'inline-block', marginTop: '2rem' }}>
            ← All products
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .detail-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
