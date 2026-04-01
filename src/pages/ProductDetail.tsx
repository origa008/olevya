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
      <div style={{ padding: '4rem var(--pad-x)' }}>
        <div className="inner">
          <p style={{ fontWeight: 300 }}>Product not found.</p>
          <Link to="/shop" className="link-shop-row" style={{ marginTop: '1.25rem' }}>
            Back to shop <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: '#fff', padding: 'clamp(2rem, 5vw, 3rem) 0 clamp(3rem, 8vw, 5rem)' }}>
      <div
        className="inner detail-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(1.5rem, 4vw, 3rem)',
          alignItems: 'start',
        }}
      >
        <div style={{ borderRadius: 0, overflow: 'hidden', border: '1px solid var(--color-border)' }}>
          <img src={product.image} alt="" style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }} />
        </div>

        <div>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
            olevya
          </p>
          <h1 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', marginBottom: '0.75rem' }}>
            <span className="section-title__line">{product.name}</span>
          </h1>
          <p style={{ fontSize: '1.05rem', fontWeight: 400, marginBottom: '1.25rem' }}>$ {product.price.toFixed(2)}</p>
          <p style={{ fontSize: '0.92rem', fontWeight: 300, color: 'var(--color-text-muted)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <label style={{ fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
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
                borderRadius: 0,
                border: '1px solid var(--color-border)',
                fontFamily: 'inherit',
                fontWeight: 400,
              }}
            />
          </div>

          <button
            type="button"
            className="cta-shop"
            onClick={() => addItem(product, qty)}
            style={{ border: 'none', marginBottom: '1.5rem' }}
          >
            <span>Add to bag</span>
            <span className="cta-shop__arrow" aria-hidden>
              ↗
            </span>
          </button>

          <div style={{ fontSize: '0.82rem', fontWeight: 300, color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
            <p style={{ margin: '0 0 0.5rem', fontWeight: 500, color: 'var(--color-text)' }}>Ingredients</p>
            <p style={{ margin: 0 }}>{product.ingredients}</p>
          </div>

          <Link to="/shop" className="link-shop-row" style={{ marginTop: '2rem' }}>
            All products <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
