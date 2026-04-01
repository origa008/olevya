import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { CtaShopNow } from './CtaShopNow'

const nav = [
  { to: '/shop', label: 'Shop' },
  { to: '/#about', label: 'About' },
  { to: '/#science', label: 'Science' },
  { to: '/#contact', label: 'Contact' },
]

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
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const [solid, setSolid] = useState(!onHome)

  useEffect(() => {
    if (!onHome) {
      setSolid(true)
      return
    }
    const tick = () => setSolid(window.scrollY > 48)
    tick()
    window.addEventListener('scroll', tick, { passive: true })
    return () => window.removeEventListener('scroll', tick)
  }, [onHome])

  const isLight = solid || !onHome
  const fg = isLight ? '#0c0c0c' : '#ffffff'
  const bg = isLight ? 'rgba(255,255,255,0.98)' : 'transparent'
  const border = isLight ? '1px solid var(--color-border)' : '1px solid rgba(255,255,255,0.2)'

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: 'var(--header-h)',
        background: bg,
        color: fg,
        borderBottom: border,
        transition: 'background 0.2s, color 0.2s, border 0.2s',
      }}
    >
      <div
        className="inner"
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <Link
          to="/"
          style={{
            fontWeight: 400,
            fontSize: '1rem',
            letterSpacing: '0.02em',
            color: fg,
            flexShrink: 0,
          }}
        >
          olevya
        </Link>

        <nav
          aria-label="Main"
          style={{
            display: 'none',
            gap: 'clamp(1.25rem, 3vw, 2rem)',
            fontSize: '0.68rem',
            fontWeight: 400,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: fg,
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
          className="header-nav"
        >
          {nav.map((item) => (
            <Link key={item.label} to={item.to} style={{ opacity: 0.92 }}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexShrink: 0 }}>
          <div className="header-cta-wrap">
            {onHome && !solid ? (
              <CtaShopNow />
            ) : (
              <Link
                to="/shop"
                className="cta-shop"
                style={{
                  background: isLight ? 'var(--color-dark)' : 'var(--color-dark)',
                }}
              >
                <span>Shop now</span>
                <span className="cta-shop__arrow" aria-hidden>
                  ↗
                </span>
              </Link>
            )}
          </div>
          <Link
            to="/cart"
            aria-label={`Shopping bag, ${itemCount} items`}
            style={{
              color: fg,
              padding: '8px',
              position: 'relative',
              display: 'flex',
            }}
          >
            <IconBag />
            {itemCount > 0 ? (
              <span
                style={{
                  position: 'absolute',
                  top: 2,
                  right: 2,
                  minWidth: 14,
                  height: 14,
                  background: isLight ? 'var(--color-dark)' : '#fff',
                  color: isLight ? '#fff' : 'var(--color-dark)',
                  fontSize: 9,
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 0,
                }}
              >
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

      <style>{`
        @media (min-width: 860px) {
          .header-nav { display: flex !important; }
        }
        @media (max-width: 859px) {
          .header-cta-wrap .cta-shop span:first-child { font-size: 0.6rem; padding-left: 0.65rem; }
          .header-cta-wrap .cta-shop__arrow { width: 38px; height: 38px; min-height: 38px; }
        }
      `}</style>
    </header>
  )
}
