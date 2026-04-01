import { Link } from 'react-router-dom'

const heroImg =
  'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1600&q=80'

export function HeroSection() {
  return (
    <section className="section-dark" style={{ position: 'relative', overflow: 'hidden' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: 'min(88vh, 820px)',
        }}
        className="hero-grid"
      >
        <div
          style={{
            position: 'relative',
            padding: 'clamp(2rem, 5vw, 4rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            zIndex: 2,
          }}
        >
          <h1
            style={{
              fontSize: 'clamp(2.25rem, 5.5vw, 3.85rem)',
              fontWeight: 200,
              lineHeight: 1.08,
              color: '#fff',
              maxWidth: '14ch',
              marginBottom: '1.75rem',
            }}
          >
            Revitalize your skin with{' '}
            <span className="em-serif" style={{ color: 'rgba(255,255,255,0.95)' }}>
              confidence
            </span>
            .
          </h1>
          <p
            style={{
              fontSize: '0.9rem',
              fontWeight: 300,
              color: 'var(--color-text-dark-muted)',
              maxWidth: 340,
              marginBottom: '1.75rem',
              lineHeight: 1.65,
            }}
          >
            Lightweight body lotions that absorb in seconds and leave a satin finish—no film, no fuss.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
            <Link to="/shop" className="btn-pill btn-pill--light">
              Shop now
            </Link>
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 'clamp(1.5rem, 4vw, 2.5rem)',
              left: 'clamp(1rem, 4vw, 2.5rem)',
              display: 'flex',
              gap: 'var(--gap-tight)',
              flexWrap: 'wrap',
            }}
            className="hero-floats"
          >
            <div
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 'var(--radius-card)',
                padding: '0.65rem 1rem',
                fontSize: '0.72rem',
                fontWeight: 300,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.75)',
              }}
            >
              99% naturally derived
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 'var(--radius-card)',
                padding: '0.65rem 1rem',
                fontSize: '0.72rem',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.8)',
              }}
            >
              Free shipping over $75
            </div>
          </div>
        </div>

        <div style={{ position: 'relative', minHeight: 280 }}>
          <img
            src={heroImg}
            alt="Model with glowing skin"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              position: 'absolute',
              inset: 0,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, var(--color-dark) 0%, transparent 45%)',
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          .hero-grid > div:last-child {
            min-height: 360px;
            order: -1;
          }
          .hero-floats {
            position: relative !important;
            left: auto !important;
            bottom: auto !important;
            margin-top: 1.5rem;
          }
        }
      `}</style>
    </section>
  )
}
