import { Link } from 'react-router-dom'

export function StatsSection() {
  return (
    <section className="section-light" style={{ padding: 'clamp(2.5rem, 6vw, 4rem) 0' }}>
      <div className="inner">
        <div
          className="stats-head"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            alignItems: 'end',
            gap: '1.5rem',
            marginBottom: '1.75rem',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 3.2vw, 2.65rem)',
              fontWeight: 200,
              color: 'var(--color-text-light)',
              maxWidth: 520,
              lineHeight: 1.1,
            }}
          >
            Discover customer love for{' '}
            <span className="em-serif" style={{ color: 'var(--color-text-light)' }}>
              olevya
            </span>
            .
          </h2>
          <Link to="/shop" className="btn-pill btn-pill--dark" style={{ height: 'fit-content' }}>
            See all
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--gap-tight)',
          }}
          className="stats-grid"
        >
          <div
            style={{
              borderRadius: 'var(--radius-card)',
              overflow: 'hidden',
              aspectRatio: '1',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1596755094514-f87d09e8a0f6?w=400&q=80"
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div
            className="section-dark"
            style={{
              borderRadius: 'var(--radius-card)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              minHeight: 140,
            }}
          >
            <span style={{ fontSize: 'clamp(2.5rem, 6vw, 3.5rem)', fontWeight: 200, lineHeight: 1 }}>99%</span>
            <span style={{ fontSize: '0.72rem', fontWeight: 300, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.65 }}>
              natural origin
            </span>
          </div>

          <div
            style={{
              borderRadius: 'var(--radius-card)',
              background: 'var(--color-light-muted)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
            }}
          >
            <span style={{ fontSize: 'clamp(2rem, 5vw, 2.85rem)', fontWeight: 200, color: 'var(--color-text-light)', lineHeight: 1 }}>
              120K
            </span>
            <span style={{ fontSize: '0.72rem', fontWeight: 300, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-light-muted)' }}>
              bottles sold
            </span>
          </div>

          <div
            style={{
              borderRadius: 'var(--radius-card)',
              background: '#fff',
              border: '1px solid rgba(0,0,0,0.06)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: '2rem', fontWeight: 200, lineHeight: 1 }}>#2</span>
            <p style={{ fontSize: '0.78rem', fontWeight: 300, color: 'var(--color-text-light-muted)', margin: 0, lineHeight: 1.5 }}>
              ranked indie body care
            </p>
          </div>
        </div>

        <div
          style={{
            marginTop: 'var(--gap-tight)',
            borderRadius: 'var(--radius-card)',
            border: '1px solid rgba(0,0,0,0.06)',
            background: '#fff',
            padding: '1.5rem',
            display: 'grid',
            gridTemplateColumns: 'auto 1fr auto',
            gap: '1.25rem',
            alignItems: 'center',
          }}
          className="stats-quote"
        >
          <span style={{ fontSize: '2rem', lineHeight: 1, opacity: 0.25, fontFamily: 'Georgia, serif' }}>“</span>
          <div>
            <p style={{ fontSize: '0.95rem', fontWeight: 300, color: 'var(--color-text-light)', margin: 0, lineHeight: 1.6 }}>
              Finally a lotion that doesn’t sit on my skin. The scent is barely there—in the best way.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1rem' }}>
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=96&q=80"
                alt=""
                width={40}
                height={40}
                style={{ borderRadius: 'var(--radius-card)', objectFit: 'cover' }}
              />
              <div>
                <p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 400 }}>Amelia R.</p>
                <p style={{ margin: 0, fontSize: '0.72rem', color: 'var(--color-text-light-muted)' }}>Portland · Aug 12</p>
              </div>
            </div>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#c4a035', letterSpacing: 0.15 }}>★★★★★</div>
        </div>

        <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'center' }}>
          <Link to="/shop" className="btn-pill btn-pill--dark">
            Read more
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .stats-head { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 520px) {
          .stats-grid { grid-template-columns: 1fr !important; }
          .stats-quote { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
