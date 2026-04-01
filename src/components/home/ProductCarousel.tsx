import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../../data/products'

function Arrow({ dir }: { dir: 'prev' | 'next' }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      {dir === 'prev' ? <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}

export function ProductCarousel() {
  const scroller = useRef<HTMLDivElement>(null)

  const scrollBy = (delta: number) => {
    scroller.current?.scrollBy({ left: delta, behavior: 'smooth' })
  }

  return (
    <section className="section-dark" style={{ padding: 'clamp(2.5rem, 6vw, 4rem) 0' }}>
      <div className="inner">
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'flex-end',
            gap: '1.5rem',
            marginBottom: '1.25rem',
            flexWrap: 'wrap',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
              fontWeight: 200,
              color: '#fff',
              textAlign: 'right',
              maxWidth: 520,
              lineHeight: 1.12,
              marginLeft: 'auto',
            }}
          >
            Silky lotions,{' '}
            <span className="em-serif" style={{ color: 'rgba(255,255,255,0.92)' }}>
              warm comfort
            </span>
            <br />
            for every day.
          </h2>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--gap-tight)', marginBottom: '1rem' }}>
          <button
            type="button"
            aria-label="Previous products"
            onClick={() => scrollBy(-280)}
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Arrow dir="prev" />
          </button>
          <button
            type="button"
            aria-label="Next products"
            onClick={() => scrollBy(280)}
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Arrow dir="next" />
          </button>
        </div>

        <div
          ref={scroller}
          style={{
            display: 'flex',
            gap: 'var(--gap-tight)',
            overflowX: 'auto',
            paddingBottom: '0.5rem',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
          className="carousel-scroll"
        >
          {products.map((p) => (
            <Link
              key={p.id}
              to={`/product/${p.slug}`}
              style={{
                flex: '0 0 clamp(160px, 42vw, 220px)',
                background: 'var(--color-dark-soft)',
                borderRadius: 'var(--radius-card)',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.06)',
                color: 'inherit',
                textDecoration: 'none',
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
                      background: '#fff',
                      color: 'var(--color-dark)',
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
              <div style={{ padding: '0.85rem 0.9rem 1rem' }}>
                <p style={{ fontSize: '0.78rem', fontWeight: 300, color: 'rgba(255,255,255,0.88)', marginBottom: 4, lineHeight: 1.35 }}>
                  {p.name}
                </p>
                <p style={{ fontSize: '0.8rem', fontWeight: 400, color: '#fff' }}>${p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .carousel-scroll::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  )
}
