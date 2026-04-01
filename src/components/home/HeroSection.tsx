import { Link } from 'react-router-dom'
import { CtaShopNow } from '../CtaShopNow'
import { products } from '../../data/products'

const heroBg =
  'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=2000&q=85'

export function HeroSection() {
  const featured = products[0]

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        color: '#fff',
      }}
    >
      <img
        src={heroBg}
        alt=""
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0.35) 100%)',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          paddingTop: 'var(--header-h)',
        }}
      >
        <div
          className="inner"
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            paddingBottom: '2rem',
          }}
        >
          <h1
            style={{
              fontSize: 'clamp(2.25rem, 6vw, 4rem)',
              fontWeight: 600,
              lineHeight: 1.05,
              maxWidth: '12ch',
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            Glow confidently.
            <br />
            Powered by care.
          </h1>
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            borderTop: '1px solid rgba(255,255,255,0.35)',
            background: 'rgba(0,0,0,0.15)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <div
            className="inner hero-bottom-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'clamp(1rem, 4vw, 3rem)',
              alignItems: 'center',
              paddingTop: '1.25rem',
              paddingBottom: '1.25rem',
            }}
          >
            <Link
              to={`/product/${featured.slug}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                color: '#fff',
              }}
              className="hero-featured"
            >
              <img
                src={featured.image}
                alt=""
                width={72}
                height={72}
                style={{
                  width: 72,
                  height: 72,
                  objectFit: 'cover',
                  borderRadius: 0,
                  flexShrink: 0,
                }}
              />
              <div>
                <p style={{ margin: 0, fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.85 }}>
                  Featured
                </p>
                <p style={{ margin: '6px 0 4px', fontSize: '0.95rem', fontWeight: 500 }}>{featured.name}</p>
                <p style={{ margin: 0, fontSize: '0.78rem', fontWeight: 300, opacity: 0.75, lineHeight: 1.45 }}>
                  {featured.shortDescription}
                </p>
                <p style={{ margin: '8px 0 0', fontSize: '0.88rem', fontWeight: 500 }}>${featured.price}</p>
              </div>
            </Link>

            <div style={{ textAlign: 'left' }} className="hero-bottom-copy">
              <p
                style={{
                  margin: '0 0 1.1rem',
                  fontSize: '0.88rem',
                  fontWeight: 300,
                  lineHeight: 1.65,
                  opacity: 0.92,
                  maxWidth: 420,
                }}
              >
                Formulas that simplify your body care—developed with dermatological care for everyday radiance.
              </p>
              <CtaShopNow />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-bottom-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-featured {
            padding-bottom: 0.5rem;
            border-bottom: 1px solid rgba(255,255,255,0.2);
          }
        }
      `}</style>
    </section>
  )
}
