import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const nav = [
  { to: '/shop', label: 'Shop' },
  { to: '/shop', label: 'Collection' },
  { to: '/#about', label: 'About' },
  { to: '/shop', label: 'Lookbook' },
  { to: '/#journal', label: 'Blog' },
]

function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" strokeLinecap="round" />
    </svg>
  )
}

function IconUser() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden>
      <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
      <path d="M4 20a8 8 0 0 1 16 0" strokeLinecap="round" />
    </svg>
  )
}

function IconBag() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden>
      <path d="M6 7h12l-1 14H7L6 7Z" strokeLinejoin="round" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2" strokeLinecap="round" />
    </svg>
  )
}

export function Header() {
  const { itemCount } = useCart()

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        height: 'var(--header-h)',
        background: 'var(--color-dark)',
        color: 'rgba(255,255,255,0.92)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div
        className="inner"
        style={{
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        <Link
          to="/"
          style={{
            fontWeight: 300,
            fontSize: '1.05rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            justifySelf: 'start',
          }}
        >
          olevya
        </Link>

        <nav
          aria-label="Main"
          style={{
            display: 'none',
            gap: 'clamp(1rem, 2.5vw, 1.75rem)',
            fontSize: '0.72rem',
            fontWeight: 300,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
          className="header-nav"
        >
          {nav.map((item) => (
            <Link key={item.label} to={item.to} style={{ opacity: 0.85 }}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', justifySelf: 'end' }}>
          <button type="button" aria-label="Search" style={{ color: 'inherit', padding: '4px' }}>
            <IconSearch />
          </button>
          <button type="button" aria-label="Account" style={{ color: 'inherit', padding: '4px' }}>
            <IconUser />
          </button>
          <Link
            to="/cart"
            aria-label={`Shopping bag, ${itemCount} items`}
            style={{
              color: 'inherit',
              padding: '4px',
              position: 'relative',
              display: 'flex',
            }}
          >
            <IconBag />
            {itemCount > 0 ? (
              <span
                style={{
                  position: 'absolute',
                  top: -4,
                  right: -6,
                  minWidth: 16,
                  height: 16,
                  borderRadius: 999,
                  background: '#fff',
                  color: 'var(--color-dark)',
                  fontSize: 10,
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .header-nav { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
