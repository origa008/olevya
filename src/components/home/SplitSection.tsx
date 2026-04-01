import { Link } from 'react-router-dom'

export function SplitSection() {
  return (
    <section id="about" className="section-light" style={{ padding: 'clamp(2.5rem, 6vw, 4rem) 0' }}>
      <div
        className="inner split-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'var(--gap-tight)',
          alignItems: 'stretch',
        }}
      >
        <div style={{ padding: 'clamp(1rem, 3vw, 2rem) 0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2
            style={{
              fontSize: 'clamp(1.65rem, 3vw, 2.5rem)',
              fontWeight: 200,
              color: 'var(--color-text-light)',
              lineHeight: 1.1,
              marginBottom: '1.25rem',
            }}
          >
            Explore care that{' '}
            <span className="em-serif" style={{ color: 'var(--color-text-light)' }}>
              fits you
            </span>
            .
          </h2>

          <div
            style={{
              width: 'min(100%, 260px)',
              aspectRatio: '1',
              borderRadius: 'var(--radius-card)',
              overflow: 'hidden',
              marginBottom: '1.25rem',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1617897903246-719242758050?w=520&q=80"
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <p
            style={{
              fontSize: '0.9rem',
              fontWeight: 300,
              color: 'var(--color-text-light-muted)',
              maxWidth: 400,
              lineHeight: 1.65,
              marginBottom: '1.25rem',
            }}
          >
            We keep formulas legible and textures weightless so your routine stays calm—from shower to sleeve.
          </p>

          <Link to="/shop" className="text-link">
            Shop the collection
          </Link>
        </div>

        <div
          style={{
            borderRadius: 'var(--radius-card)',
            overflow: 'hidden',
            minHeight: 420,
            position: 'relative',
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=900&q=80"
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .split-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
