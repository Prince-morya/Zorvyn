import { useFinance } from '../../hooks/useFinance'
import { formatCurrency } from '../../utils/finance'
import SectionHeading from '../ui/SectionHeading'

function InsightsSection() {
  const { insights, summary } = useFinance()

  return (
    <section className="dashboard-section">
      <SectionHeading
        eyebrow="Insights"
        title="Plain-language takeaways from the data"
        description="These notes turn raw numbers into a short narrative you can act on quickly."
      />

      <div className="insights-grid">
        <article className="panel insight-card">
          <p className="insight-card__label">Highest spending category</p>
          <h3>
            {insights.highestSpendingCategory
              ? insights.highestSpendingCategory.category
              : 'No expense data'}
          </h3>
          <p className="insight-card__body">
            {insights.highestSpendingCategory
              ? `${formatCurrency(insights.highestSpendingCategory.amount)} spent in this category so far.`
              : 'Track a few expenses to reveal where most of the budget is going.'}
          </p>
        </article>

        <article className="panel insight-card">
          <p className="insight-card__label">Current direction</p>
          <h3>{summary.totalBalance >= 0 ? 'Positive momentum' : 'Needs attention'}</h3>
          <p className="insight-card__body">{insights.monthlyComparison}</p>
        </article>

        <article className="panel insight-card">
          <p className="insight-card__label">What stands out</p>
          <div className="observation-list">
            {insights.observations.map((observation) => (
              <p key={observation} className="observation-item">
                {observation}
              </p>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

export default InsightsSection
