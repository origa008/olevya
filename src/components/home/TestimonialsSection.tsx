import { useMemo, useState } from 'react'

type Review = {
  id: string
  title: string
  body: string
  name: string
  date: string
  avatar: string
  tag: 'all' | 'latest' | 'hydration'
}

const reviews: Review[] = [
  {
    id: '1',
    title: 'Weightless on humid days',
    body: 'No tackiness after application. I layer sunscreen on top without pilling.',
    name: 'Jordan K.',
    date: 'Mar 02',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&q=80',
    tag: 'hydration',
  },
  {
    id: '2',
    title: 'Subtle scent, long moisture',
    body: 'The citrus veil is bright but not loud. Skin stays soft through office AC.',
    name: 'Priya M.',
    date: 'Feb 19',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&q=80',
    tag: 'latest',
  },
  {
    id: '3',
    title: 'Sensitive routine approved',
    body: 'Bare Mineral is the only one my dermatologist didn’t side-eye. Grateful.',
    name: 'Elliot V.',
    date: 'Jan 28',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&q=80',
    tag: 'hydration',
  },
  {
    id: '4',
    title: 'Night cream alternative',
    body: 'Moonlit Calm is richer but still sinks in. Legs and arms feel sealed.',
    name: 'Noah C.',
    date: 'Jan 04',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=96&q=80',
    tag: 'latest',
  },
  {
    id: '5',
    title: 'Gift-worthy packaging',
    body: 'Minimal bottles that look good on the sink. Sister asked where I bought them.',
    name: 'Sana L.',
    date: 'Dec 12',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=96&q=80',
    tag: 'latest',
  },
  {
    id: '6',
    title: 'Works post-shave',
    body: 'Calms redness without sting. I use it right after the shower.',
    name: 'Ren T.',
    date: 'Nov 30',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&q=80',
    tag: 'hydration',
  },
]

const filters = [
  { id: 'all' as const, label: 'All reviews' },
  { id: 'latest' as const, label: 'Latest' },
  { id: 'hydration' as const, label: 'Hydration' },
]

export function TestimonialsSection() {
  const [active, setActive] = useState<(typeof filters)[number]['id']>('all')

  const visible = useMemo(() => {
    if (active === 'all') return reviews
    return reviews.filter((r) => r.tag === active)
  }, [active])

  return (
    <section id="journal" className="section-light" style={{ padding: 'clamp(2.5rem, 6vw, 4rem) 0 4rem' }}>
      <div className="inner">
        <h2
          style={{
            fontSize: 'clamp(1.65rem, 3vw, 2.45rem)',
            fontWeight: 200,
            textAlign: 'center',
            color: 'var(--color-text-light)',
            marginBottom: '1.25rem',
            lineHeight: 1.12,
          }}
        >
          Trusted customer &amp; member testimonials
        </h2>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--gap-tight)', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActive(f.id)}
              style={{
                fontSize: '0.68rem',
                fontWeight: active === f.id ? 500 : 300,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                padding: '0.5rem 0.9rem',
                borderRadius: 999,
                border: '1px solid rgba(0,0,0,0.12)',
                background: active === f.id ? 'var(--color-dark)' : 'transparent',
                color: active === f.id ? '#fff' : 'var(--color-text-light)',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--gap-tight)',
          }}
          className="testimonial-grid"
        >
          {visible.map((r) => (
            <article
              key={r.id}
              style={{
                borderRadius: 'var(--radius-card)',
                border: '1px solid rgba(0,0,0,0.08)',
                background: '#fff',
                padding: '1.15rem 1.2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              <p style={{ margin: 0, fontSize: '0.72rem', color: '#c4a035', letterSpacing: 0.12 }}>★★★★★</p>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 400, color: 'var(--color-text-light)', lineHeight: 1.25 }}>
                {r.title}
              </h3>
              <p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 300, color: 'var(--color-text-light-muted)', lineHeight: 1.55, flex: 1 }}>
                {r.body}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginTop: '0.25rem' }}>
                <img src={r.avatar} alt="" width={36} height={36} style={{ borderRadius: 'var(--radius-card)', objectFit: 'cover' }} />
                <div>
                  <p style={{ margin: 0, fontSize: '0.78rem', fontWeight: 400 }}>{r.name}</p>
                  <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--color-text-light-muted)' }}>{r.date}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .testimonial-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .testimonial-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
