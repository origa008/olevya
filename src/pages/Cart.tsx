import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export function Cart() {
  const { lines, subtotal, setQuantity, removeItem } = useCart()

  if (lines.length === 0) {
    return (
      <div className="section-dark" style={{ padding: 'clamp(3rem, 8vw, 5rem) var(--pad-x)' }}>
        <div className="inner" style={{ textAlign: 'center', maxWidth: 480, margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 200, color: '#fff', marginBottom: '1rem' }}>
            Your bag is empty
          </h1>
          <p style={{ fontSize: '0.9rem', fontWeight: 300, color: 'var(--color-text-dark-muted)', marginBottom: '1.75rem' }}>
            Add a lotion to feel the quiet glow.
          </p>
          <Link to="/shop" className="btn-pill btn-pill--light">
            Shop now
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="section-dark" style={{ padding: 'clamp(2rem, 5vw, 3rem) 0 clamp(3rem, 8vw, 5rem)' }}>
      <div className="inner">
        <h1
          style={{
            fontSize: 'clamp(2rem, 3.5vw, 2.5rem)',
            fontWeight: 200,
            color: '#fff',
            marginBottom: '2rem',
          }}
        >
          Bag
        </h1>

        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--gap-tight)' }}>
          {lines.map((line) => (
            <li
              key={line.product.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr auto',
                gap: '1rem',
                alignItems: 'center',
                background: 'var(--color-dark-soft)',
                borderRadius: 'var(--radius-card)',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: '0.85rem',
              }}
              className="cart-line"
            >
              <Link to={`/product/${line.product.slug}`} style={{ borderRadius: 4, overflow: 'hidden' }}>
                <img src={line.product.image} alt="" width={100} height={120} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
              </Link>
              <div>
                <Link
                  to={`/product/${line.product.slug}`}
                  style={{ fontSize: '0.9rem', fontWeight: 400, color: '#fff' }}
                >
                  {line.product.name}
                </Link>
                <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: 'var(--color-text-dark-muted)' }}>
                  ${line.product.price} each
                </p>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem', fontSize: '0.72rem', color: 'var(--color-text-dark-muted)' }}>
                  Qty
                  <input
                    type="number"
                    min={1}
                    value={line.quantity}
                    onChange={(e) => setQuantity(line.product.id, Math.max(1, Number(e.target.value) || 1))}
                    style={{
                      width: 64,
                      padding: '0.35rem 0.5rem',
                      borderRadius: 'var(--radius-card)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      background: 'rgba(0,0,0,0.2)',
                      color: '#fff',
                      fontFamily: 'inherit',
                    }}
                  />
                </label>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: 0, fontSize: '0.95rem', color: '#fff' }}>
                  ${(line.product.price * line.quantity).toFixed(0)}
                </p>
                <button
                  type="button"
                  onClick={() => removeItem(line.product.id)}
                  style={{
                    marginTop: '0.5rem',
                    fontSize: '0.68rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-dark-muted)',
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
            borderTop: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '1rem',
            alignItems: 'center',
          }}
        >
          <p style={{ margin: 0, fontSize: '1rem', fontWeight: 300, color: '#fff' }}>
            Subtotal <strong style={{ fontWeight: 400 }}>${subtotal.toFixed(0)}</strong>
          </p>
          <button type="button" className="btn-pill btn-pill--light" style={{ border: 'none' }}>
            Checkout
          </button>
        </div>

        <Link
          to="/shop"
          style={{
            display: 'inline-block',
            marginTop: '1.5rem',
            fontSize: '0.78rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-text-dark-muted)',
          }}
        >
          Continue shopping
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
