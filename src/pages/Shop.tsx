import { Link } from 'react-router-dom'
import { products } from '../data/products'

export function Shop() {
  return (
    <div style={{ background: '#fff', padding: 'clamp(2rem, 5vw, 3rem) 0 clamp(3rem, 10vw, 6rem)' }}>
      <div className="inner">
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
            marginBottom: '1.5rem',
            flexWrap: 'wrap',
          }}
        >
          <h1 className="section-title" style={{ margin: 0 }}>
            <span className="section-title__line">Ready to</span>
            <span className="section-title__line">wear.</span>
          </h1>
          <Link to="/cart" className="link-shop-row">
            View bag <span aria-hidden>→</span>
          </Link>
        </div>
        <p style={{ fontSize: '0.9rem', fontWeight: 300, color: 'var(--color-text-muted)', maxWidth: 480, marginBottom: '2rem' }}>
          Full-size cards. Minimal gutter. Every lotion in the line.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--gap-cards)',
          }}
          className="shop-grid"
        >
          {products.map((p) => (
            <Link
              key={p.id}
              to={`/product/${p.slug}`}
              style={{
                color: 'inherit',
                display: 'block',
                borderRadius: 0,
                overflow: 'hidden',
                background: '#fff',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '3 / 4', background: '#f4f4f4' }}>
                <img src={p.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {p.badge ? (
                  <span
                    style={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                      background: '#fff',
                      color: 'var(--color-dark)',
                      fontSize: '0.55rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      padding: '0.35rem 0.5rem',
                      borderRadius: 0,
                    }}
                  >
                    {p.badge}
                  </span>
                ) : null}
              </div>
              <div style={{ padding: '1rem 0 0' }}>
                <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 400 }}>{p.name}</p>
                <p style={{ margin: '6px 0 0', fontSize: '0.88rem', fontWeight: 300, color: 'var(--color-text-muted)' }}>
                  $ {p.price.toFixed(2)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .shop-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 520px) {
          .shop-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
