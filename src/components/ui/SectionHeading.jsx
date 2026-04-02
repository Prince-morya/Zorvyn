function SectionHeading({ eyebrow, title, description, actions, compact = false }) {
  return (
    <div className={`section-heading${compact ? ' section-heading--compact' : ''}`}>
      <div className="section-heading__copy">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
        {description ? <p className="section-heading__description">{description}</p> : null}
      </div>

      {actions ? <div className="section-heading__actions">{actions}</div> : null}
    </div>
  )
}

export default SectionHeading
