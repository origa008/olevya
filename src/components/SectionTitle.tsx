type SectionTitleProps = {
  line1: string
  line2?: string
  className?: string
}

export function SectionTitle({ line1, line2, className = '' }: SectionTitleProps) {
  return (
    <h2 className={`section-title ${className}`.trim()}>
      <span className="section-title__line">{line1}</span>
      {line2 ? <span className="section-title__line">{line2}</span> : null}
    </h2>
  )
}
