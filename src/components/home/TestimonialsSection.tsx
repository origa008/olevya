const reviews = [
  {
    quote:
      '“Finally a lotion that doesn’t sit on my skin. The scent is barely there—in the best way.”',
    name: 'Sarah Mitchell',
    role: 'Business traveler',
  },
  {
    quote:
      '“My legs stay smooth through long clinical shifts. I keep a bottle in my locker now.”',
    name: 'Jordan K.',
    role: 'Nursing lead',
  },
  {
    quote:
      '“Packaging looks quiet and expensive on my shelf. The formula feels clinical, not perfumed.”',
    name: 'Priya M.',
    role: 'Editor',
  },
]

function Stars() {
  return (
    <p style={{ margin: 0, fontSize: '0.85rem', letterSpacing: '0.12em', color: 'var(--color-text)' }} aria-hidden>
      ★★★★★
    </p>
  )
}

export function TestimonialsSection() {
  return (
    <section style={{ background: '#fff', padding: 'clamp(2.5rem, 6vw, 5rem) 0' }}>
      <div className="inner">
        <h2 className="section-title" style={{ marginBottom: '2rem' }}>
          <span className="section-title__line">What our</span>
          <span className="section-title__line">client&apos;s say.</span>
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--gap-cards)',
          }}
          className="testimonial-row"
        >
          {reviews.map((r) => (
            <article
              key={r.name}
              style={{
                border: '1px solid var(--color-border)',
                background: '#fff',
                borderRadius: 0,
                padding: 'clamp(1.25rem, 3vw, 2rem)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.1rem',
                textAlign: 'left',
              }}
            >
              <Stars />
              <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 400, lineHeight: 1.65, color: 'var(--color-text)' }}>
                {r.quote}
              </p>
              <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                <p style={{ margin: 0, fontSize: '0.88rem', fontWeight: 500 }}>{r.name}</p>
                <p style={{ margin: '4px 0 0', fontSize: '0.78rem', fontWeight: 300, color: 'var(--color-text-muted)' }}>
                  {r.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .testimonial-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
