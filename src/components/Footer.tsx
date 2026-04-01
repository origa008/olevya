import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer
      className="section-dark"
      style={{
        paddingTop: 'clamp(3rem, 8vw, 5rem)',
        paddingBottom: '2rem',
      }}
    >
      <div className="inner">
        <p
          style={{
            fontSize: 'clamp(3.5rem, 14vw, 9rem)',
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: '-0.03em',
            textTransform: 'lowercase',
            marginBottom: 'clamp(2rem, 5vw, 3.5rem)',
            color: '#fff',
          }}
        >
          olevya
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            paddingBottom: '2.5rem',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <div>
            <p
              style={{
                fontSize: '0.85rem',
                fontWeight: 300,
                color: 'var(--color-text-dark-muted)',
                lineHeight: 1.65,
                maxWidth: 280,
                marginBottom: '1.25rem',
              }}
            >
              Body lotions crafted for skin that wants quiet luxury—thin formulas, honest ingredients,
              and space to breathe.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {['in', 'fb', 'ig'].map((k) => (
                <span
                  key={k}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 'var(--radius-card)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.65rem',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    opacity: 0.9,
                  }}
                >
                  {k}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.75rem', opacity: 0.5 }}>
              Contact
            </p>
            <p style={{ fontSize: '0.9rem', fontWeight: 300, color: 'var(--color-text-dark-muted)', lineHeight: 1.8 }}>
              214 Botanical Row
              <br />
              Portland, OR
              <br />
              +1 (503) 555-0198
              <br />
              hello@olevya.co
            </p>
          </div>

          <div>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.75rem', opacity: 0.5 }}>
              Home
            </p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>
                <Link to="/shop" style={{ fontSize: '0.88rem', fontWeight: 300, opacity: 0.85 }}>
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/cart" style={{ fontSize: '0.88rem', fontWeight: 300, opacity: 0.85 }}>
                  Bag
                </Link>
              </li>
            </ul>
          </div>

          <div style={{ maxWidth: 220, justifySelf: 'end' }}>
            <img
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&q=80"
              alt=""
              style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 'var(--radius-card)' }}
            />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '1.25rem',
            fontSize: '0.72rem',
            fontWeight: 300,
            color: 'var(--color-text-dark-muted)',
            letterSpacing: '0.04em',
          }}
        >
          <span>© {new Date().getFullYear()} olevya. All rights reserved.</span>
          <span style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#privacy" style={{ opacity: 0.85 }}>
              Privacy Policy
            </a>
            <a href="#terms" style={{ opacity: 0.85 }}>
              Terms
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
