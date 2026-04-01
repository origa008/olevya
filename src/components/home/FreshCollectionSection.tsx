import { Link } from 'react-router-dom'
import { products } from '../../data/products'

export function FreshCollectionSection() {
  const row = products.slice(0, 3)

  return (
    <section style={{ background: '#fff', padding: 'clamp(2.5rem, 6vw, 4.5rem) 0' }}>
      <div className="inner">
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
            marginBottom: '1.25rem',
            flexWrap: 'wrap',
          }}
        >
          <h2 className="section-title" style={{ margin: 0 }}>
            <span className="section-title__line">Fresh</span>
            <span className="section-title__line">collection.</span>
          </h2>
          <Link to="/shop" className="link-shop-row">
            Shop now <span aria-hidden>→</span>
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--gap-cards)',
          }}
          className="fresh-grid"
        >
          {row.map((p) => (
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
              <div style={{ aspectRatio: '3 / 4', background: '#f4f4f4' }}>
                <img src={p.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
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
        @media (max-width: 768px) {
          .fresh-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
