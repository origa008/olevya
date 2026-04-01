import { Link } from 'react-router-dom'

const bg =
  'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=1800&q=80'

export function BannerSection() {
  return (
    <section style={{ position: 'relative' }}>
      <div style={{ position: 'relative', minHeight: 'min(70vh, 640px)' }}>
        <img
          src={bg}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(0deg, rgba(0,0,0,0.5), rgba(0,0,0,0.25))',
          }}
        />

        <div className="inner" style={{ position: 'relative', height: '100%', minHeight: 'min(70vh, 640px)' }}>
          <div
            style={{
              position: 'absolute',
              top: 'clamp(1rem, 3vw, 2rem)',
              left: 'var(--pad-x)',
              right: 'var(--pad-x)',
              maxWidth: 320,
            }}
          >
            <div
              style={{
                background: '#fff',
                borderRadius: 'var(--radius-card)',
                padding: '0.9rem',
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'center',
                boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=120&q=80"
                alt=""
                width={56}
                height={72}
                style={{ objectFit: 'cover', borderRadius: 4 }}
              />
              <div>
                <p style={{ margin: 0, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-light-muted)' }}>
                  Featured
                </p>
                <p style={{ margin: '4px 0 0', fontSize: '0.85rem', fontWeight: 400, color: 'var(--color-text-light)' }}>
                  Velvet Dew Daily Lotion
                </p>
                <p style={{ margin: '4px 0 0', fontSize: '0.78rem', fontWeight: 300, color: 'var(--color-text-light-muted)' }}>
                  $42 · fast absorb
                </p>
              </div>
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: 'clamp(2rem, 6vw, 4rem)',
              transform: 'translateX(-50%)',
              textAlign: 'center',
              width: 'min(100%, 640px)',
              padding: '0 var(--pad-x)',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(1.85rem, 4vw, 3rem)',
                fontWeight: 200,
                color: '#fff',
                lineHeight: 1.1,
                marginBottom: '1.5rem',
              }}
            >
              Stand out with{' '}
              <span className="em-serif" style={{ color: 'rgba(255,255,255,0.95)' }}>
                quiet glow
              </span>
            </h2>
            <Link to="/shop" className="btn-pill btn-pill--light">
              Shop now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
