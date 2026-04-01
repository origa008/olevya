import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export function Cart() {
  const { lines, subtotal, setQuantity, removeItem } = useCart()

  if (lines.length === 0) {
    return (
      <div style={{ background: 'var(--color-dark)', color: '#fff', minHeight: '60vh', padding: 'clamp(3rem, 8vw, 5rem) var(--pad-x)' }}>
        <div className="inner" style={{ textAlign: 'left', maxWidth: 480 }}>
          <h1 className="section-title" style={{ color: '#fff', marginBottom: '1rem' }}>
            <span className="section-title__line">Your bag</span>
            <span className="section-title__line">is empty.</span>
          </h1>
          <p style={{ fontSize: '0.9rem', fontWeight: 300, color: 'rgba(255,255,255,0.6)', marginBottom: '1.75rem' }}>
            Add a lotion to feel the difference.
          </p>
          <Link to="/shop" className="cta-shop cta-shop--invert">
            <span>Shop now</span>
            <span className="cta-shop__arrow" aria-hidden>
              ↗
            </span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: 'var(--color-dark)', color: '#fff', padding: 'clamp(2rem, 5vw, 3rem) 0 clamp(3rem, 8vw, 5rem)' }}>
      <div className="inner">
        <h1 className="section-title" style={{ color: '#fff', marginBottom: '2rem' }}>
          <span className="section-title__line">Your</span>
          <span className="section-title__line">bag.</span>
        </h1>

        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--gap-cards)' }}>
          {lines.map((line) => (
            <li
              key={line.product.id}
              className="cart-line"
              style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr auto',
                gap: '1rem',
                alignItems: 'center',
                background: 'rgba(255,255,255,0.04)',
                borderRadius: 0,
                border: '1px solid rgba(255,255,255,0.12)',
                padding: '1rem',
              }}
            >
              <Link to={`/product/${line.product.slug}`} style={{ borderRadius: 0, overflow: 'hidden', lineHeight: 0 }}>
                <img
                  src={line.product.image}
                  alt=""
                  width={100}
                  height={120}
                  style={{ objectFit: 'cover', width: 100, height: 120, display: 'block' }}
                />
              </Link>
              <div>
                <Link to={`/product/${line.product.slug}`} style={{ fontSize: '0.92rem', fontWeight: 500, color: '#fff' }}>
                  {line.product.name}
                </Link>
                <p style={{ margin: '6px 0 0', fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)' }}>
                  $ {line.product.price.toFixed(2)} each
                </p>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem', fontSize: '0.68rem', color: 'rgba(255,255,255,0.5)' }}>
                  Qty
                  <input
                    type="number"
                    min={1}
                    value={line.quantity}
                    onChange={(e) => setQuantity(line.product.id, Math.max(1, Number(e.target.value) || 1))}
                    style={{
                      width: 64,
                      padding: '0.35rem 0.5rem',
                      borderRadius: 0,
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'rgba(0,0,0,0.3)',
                      color: '#fff',
                      fontFamily: 'inherit',
                    }}
                  />
                </label>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 500 }}>$ {(line.product.price * line.quantity).toFixed(2)}</p>
                <button
                  type="button"
                  onClick={() => removeItem(line.product.id)}
                  style={{
                    marginTop: '0.5rem',
                    fontSize: '0.65rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.5)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div
          style={{
            marginTop: '2rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '1rem',
            alignItems: 'center',
          }}
        >
          <p style={{ margin: 0, fontSize: '1rem', fontWeight: 300, color: '#fff' }}>
            Subtotal <strong style={{ fontWeight: 500 }}>$ {subtotal.toFixed(2)}</strong>
          </p>
          <button type="button" className="cta-shop" style={{ border: 'none' }}>
            <span>Checkout</span>
            <span className="cta-shop__arrow" aria-hidden>
              ↗
            </span>
          </button>
        </div>

        <Link
          to="/shop"
          className="link-shop-row"
          style={{ marginTop: '1.5rem', color: 'rgba(255,255,255,0.75)', display: 'inline-flex' }}
        >
          Continue shopping <span aria-hidden>→</span>
        </Link>
      </div>

      <style>{`
        @media (max-width: 560px) {
          .cart-line {
            grid-template-columns: 80px 1fr !important;
          }
          .cart-line > div:last-child {
            grid-column: 1 / -1;
            text-align: left !important;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
        }
      `}</style>
    </div>
  )
}
