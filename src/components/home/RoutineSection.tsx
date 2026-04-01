import { SectionTitle } from '../SectionTitle'

const cards = [
  {
    title: 'Cleanse',
    body: 'Gentle purifiers that lift away impurities without stripping—leaving skin soft, balanced, and refreshed.',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=900&q=80',
  },
  {
    title: 'Treat',
    body: 'Potent, high-performance lotions with actives that target dryness and texture for visible comfort.',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=900&q=80',
  },
  {
    title: 'Protect',
    body: 'Intelligent moisturizers that seal hydration and support your barrier all day long.',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=900&q=80',
  },
]

export function RoutineSection() {
  return (
    <section id="about" style={{ background: 'var(--color-bg-cream)', padding: 'clamp(2.5rem, 6vw, 4.5rem) 0' }}>
      <div className="inner">
        <SectionTitle line1="Your routine," line2="reimagined." />
        <p
          id="science"
          style={{
            margin: '1rem 0 0',
            fontSize: '0.9rem',
            fontWeight: 300,
            color: 'var(--color-text-muted)',
            maxWidth: 520,
            lineHeight: 1.65,
          }}
        >
          Three steps. Sharp lines. Body lotions designed to work quietly on every skin type.
        </p>

        <div
          style={{
            marginTop: '2rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--gap-cards)',
          }}
          className="routine-grid"
        >
          {cards.map((c) => (
            <article
              key={c.title}
              style={{
                position: 'relative',
                minHeight: 'min(72vh, 640px)',
                borderRadius: 0,
                overflow: 'hidden',
              }}
            >
              <img
                src={c.image}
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
                  background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 40%, rgba(0,0,0,0.75) 100%)',
                }}
              />
              <h3
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  left: '1.25rem',
                  right: '1.25rem',
                  margin: 0,
                  fontSize: 'clamp(1.25rem, 2.2vw, 1.65rem)',
                  fontWeight: 500,
                  color: '#fff',
                  letterSpacing: '0.02em',
                }}
              >
                {c.title}
              </h3>
              <p
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  margin: 0,
                  padding: '1.25rem',
                  fontSize: '0.82rem',
                  fontWeight: 300,
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,0.92)',
                }}
              >
                {c.body}
              </p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .routine-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
