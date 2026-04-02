import { formatCurrency } from '../../utils/finance'

function SummaryCard({ label, value, tone }) {
  return (
    <article className={`summary-card summary-card--${tone}`}>
      <p className="summary-card__label">{label}</p>
      <strong className="summary-card__value">{formatCurrency(value)}</strong>
    </article>
  )
}

export default SummaryCard
