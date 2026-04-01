import { Link } from 'react-router-dom'
import { products } from '../data/products'

export function Shop() {
  return (
    <div className="section-light" style={{ padding: 'clamp(2rem, 5vw, 3rem) 0 clamp(3rem, 8vw, 5rem)' }}>
      <div className="inner">
        <h1
          style={{
            fontSize: 'clamp(2rem, 4vw, 2.85rem)',
            fontWeight: 200,
            marginBottom: '0.5rem',
            color: 'var(--color-text-light)',
          }}
        >
          Shop{' '}
          <span className="em-serif" style={{ color: 'var(--color-text-light)' }}>
            body lotions
          </span>
        </h1>
        <p style={{ fontSize: '0.9rem', fontWeight: 300, color: 'var(--color-text-light-muted)', maxWidth: 460, marginBottom: '2rem' }}>
          Tight gaps, soft corners—everything in one calm grid.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: 'var(--gap-tight)',
          }}
        >
          {products.map((p) => (
            <Link
              key={p.id}
              to={`/product/${p.slug}`}
              style={{
                borderRadius: 'var(--radius-card)',
                overflow: 'hidden',
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.06)',
                color: 'inherit',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '3/4' }}>
                <img src={p.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {p.badge ? (
                  <span
                    style={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      background: 'var(--color-dark)',
                      color: '#fff',
                      fontSize: '0.58rem',
                      fontWeight: 500,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      padding: '0.35rem 0.5rem',
                      borderRadius: 4,
                    }}
                  >
                    {p.badge}
                  </span>
                ) : null}
              </div>
              <div style={{ padding: '0.9rem 1rem 1.1rem' }}>
                <p style={{ fontSize: '0.82rem', fontWeight: 400, margin: 0 }}>{p.name}</p>
                <p style={{ fontSize: '0.84rem', fontWeight: 300, margin: '6px 0 0', color: 'var(--color-text-light-muted)' }}>
                  ${p.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
