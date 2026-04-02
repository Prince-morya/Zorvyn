import {
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useFinance } from '../../hooks/useFinance'
import { formatChartCurrency, formatCurrency } from '../../utils/finance'
import SectionHeading from '../ui/SectionHeading'
import SummaryCard from '../ui/SummaryCard'

const chartPalette = ['#2563eb', '#0f766e', '#7c3aed', '#f59e0b', '#ef4444', '#14b8a6']

function OverviewSection() {
  const { summary, monthlyTrend, categoryBreakdown } = useFinance()

  return (
    <section className="dashboard-section">
      <SectionHeading
        eyebrow="Overview"
        title="A quick read on where your money stands"
        description="The top line tells you what is available, while the charts show how cash flow is evolving over time."
      />

      <div className="summary-grid">
        <SummaryCard label="Total Balance" value={summary.totalBalance} tone="balance" />
        <SummaryCard label="Total Income" value={summary.totalIncome} tone="income" />
        <SummaryCard label="Total Expenses" value={summary.totalExpenses} tone="expense" />
      </div>

      <div className="chart-grid">
        <article className="panel chart-card">
          <SectionHeading
            compact
            title="Balance trend"
            description="A monthly view of how income and expenses shape the running balance."
          />

          {monthlyTrend.length ? (
            <div className="chart-shell">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrend}>
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: 'var(--text-soft)' }}
                  />
                  <YAxis
                    tickFormatter={formatChartCurrency}
                    tickLine={false}
                    axisLine={false}
                    width={72}
                    tick={{ fill: 'var(--text-soft)' }}
                  />
                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      borderRadius: 18,
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--panel-bg)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="balance"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={{ r: 4, strokeWidth: 0 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="empty-state">
              <h3>No trend data yet</h3>
              <p>Add a few entries to start seeing the balance move month by month.</p>
            </div>
          )}
        </article>

        <article className="panel chart-card">
          <SectionHeading
            compact
            title="Spending mix"
            description="A breakdown of where expense pressure is coming from right now."
          />

          {categoryBreakdown.length ? (
            <div className="chart-shell">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryBreakdown}
                    dataKey="amount"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    innerRadius={68}
                    outerRadius={104}
                    paddingAngle={3}
                  >
                    {categoryBreakdown.map((item, index) => (
                      <Cell key={item.category} fill={chartPalette[index % chartPalette.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      borderRadius: 18,
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--panel-bg)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    wrapperStyle={{ color: 'var(--text-soft)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="empty-state">
              <h3>No expense data yet</h3>
              <p>Once expenses are added, category patterns will appear here automatically.</p>
            </div>
          )}
        </article>
      </div>
    </section>
  )
}

export default OverviewSection
