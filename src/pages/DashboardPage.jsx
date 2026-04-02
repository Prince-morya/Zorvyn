import { Suspense, lazy } from 'react'
import InsightsSection from '../components/dashboard/InsightsSection'
import PageHeader from '../components/layout/PageHeader'
import TransactionsSection from '../components/transactions/TransactionsSection'

const OverviewSection = lazy(() => import('../components/dashboard/OverviewSection'))

function DashboardPage() {
  return (
    <main className="app-shell">
      <PageHeader />
      <Suspense
        fallback={
          <section className="dashboard-section">
            <article className="panel loading-panel">
              <p className="eyebrow">Overview</p>
              <h2>Loading charts…</h2>
              <p className="section-heading__description">
                Preparing the balance trend and spending breakdown.
              </p>
            </article>
          </section>
        }
      >
        <OverviewSection />
      </Suspense>
      <TransactionsSection />
      <InsightsSection />
    </main>
  )
}

export default DashboardPage
