import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer id="contact" style={{ background: 'var(--color-dark)', color: '#fff', padding: 'clamp(3rem, 8vw, 5rem) 0 2rem' }}>
      <div className="inner">
        <p
          style={{
            fontSize: 'clamp(3rem, 12vw, 7rem)',
            fontWeight: 600,
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
            textTransform: 'lowercase',
            margin: '0 0 2.5rem',
          }}
        >
          olevya
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            paddingBottom: '2rem',
            borderBottom: '1px solid rgba(255,255,255,0.15)',
          }}
        >
          <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 300, lineHeight: 1.65, color: 'rgba(255,255,255,0.65)', maxWidth: 300 }}>
            Body lotions with quiet formulas and sharp edges—made for skin that prefers less noise.
          </p>
          <div>
            <p style={{ margin: '0 0 0.6rem', fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.5 }}>
              Contact
            </p>
            <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 300, lineHeight: 1.8, color: 'rgba(255,255,255,0.75)' }}>
              214 Botanical Row
              <br />
              Portland, OR
              <br />
              hello@olevya.co
            </p>
          </div>
          <div>
            <p style={{ margin: '0 0 0.6rem', fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.5 }}>
              Shop
            </p>
            <Link to="/shop" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 300, marginBottom: '0.35rem', opacity: 0.85 }}>
              All products
            </Link>
            <Link to="/cart" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 300, opacity: 0.85 }}>
              Bag
            </Link>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '1.25rem',
            fontSize: '0.68rem',
            fontWeight: 300,
            letterSpacing: '0.06em',
            color: 'rgba(255,255,255,0.45)',
          }}
        >
          <span>© {new Date().getFullYear()} olevya</span>
          <span style={{ display: 'flex', gap: '1.25rem' }}>
            <a href="#privacy" style={{ color: 'inherit' }}>
              Privacy
            </a>
            <a href="#terms" style={{ color: 'inherit' }}>
              Terms
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
