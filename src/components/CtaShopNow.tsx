import { Link } from 'react-router-dom'

type CtaShopNowProps = {
  to?: string
  className?: string
}

export function CtaShopNow({ to = '/shop', className = '' }: CtaShopNowProps) {
  return (
    <Link to={to} className={`cta-shop ${className}`.trim()}>
      <span>Shop now</span>
      <span className="cta-shop__arrow" aria-hidden>
        ↗
      </span>
    </Link>
  )
}
