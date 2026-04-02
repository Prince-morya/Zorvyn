import { useMemo, useState } from 'react'
import { useFinance } from '../../hooks/useFinance'
import {
  exportTransactionsAsCsv,
  exportTransactionsAsJson,
  formatCurrency,
  formatDate,
} from '../../utils/finance'
import SectionHeading from '../ui/SectionHeading'
import TransactionForm from './TransactionForm'

function TransactionsSection() {
  const {
    transactions,
    visibleTransactions,
    filters,
    updateFilters,
    resetFilters,
    saveTransaction,
    deleteTransaction,
    resetTransactions,
    selectedRole,
  } = useFinance()
  const [selectedTransactionId, setSelectedTransactionId] = useState(null)

  const selectedTransaction = useMemo(
    () => transactions.find((transaction) => transaction.id === selectedTransactionId) || null,
    [selectedTransactionId, transactions],
  )

  function handleSave(transactionDraft, transactionId) {
    saveTransaction(transactionDraft, transactionId)
    setSelectedTransactionId(null)
  }

  function handleDelete(transactionId) {
    if (selectedTransactionId === transactionId) {
      setSelectedTransactionId(null)
    }

    deleteTransaction(transactionId)
  }

  const visibleCountLabel = `${visibleTransactions.length} of ${transactions.length} transaction${
    transactions.length === 1 ? '' : 's'
  } shown`

  return (
    <section className="dashboard-section">
      <SectionHeading
        eyebrow="Transactions"
        title="Search, sort, and maintain the working ledger"
        description="Use the controls below to narrow down activity or switch to admin mode to update entries."
        actions={
          <>
            <button
              type="button"
              className="ghost-button"
              onClick={() => exportTransactionsAsCsv(visibleTransactions)}
              disabled={!visibleTransactions.length}
            >
              Export CSV
            </button>
            <button
              type="button"
              className="ghost-button"
              onClick={() => exportTransactionsAsJson(visibleTransactions)}
              disabled={!visibleTransactions.length}
            >
              Export JSON
            </button>
            {selectedRole === 'admin' ? (
              <button type="button" className="ghost-button" onClick={resetTransactions}>
                Reset demo data
              </button>
            ) : null}
          </>
        }
      />

      <div className="transactions-layout">
        <article className="panel table-panel">
          <div className="filter-bar">
            <label>
              <span>Search</span>
              <input
                type="search"
                placeholder="Category, description, or amount"
                value={filters.searchTerm}
                onChange={(event) => updateFilters({ searchTerm: event.target.value })}
              />
            </label>

            <label>
              <span>Type</span>
              <select
                value={filters.type}
                onChange={(event) => updateFilters({ type: event.target.value })}
              >
                <option value="all">All</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </label>

            <label>
              <span>Sort by</span>
              <select
                value={filters.sortBy}
                onChange={(event) => updateFilters({ sortBy: event.target.value })}
              >
                <option value="date-desc">Newest first</option>
                <option value="date-asc">Oldest first</option>
                <option value="amount-desc">Highest amount</option>
                <option value="amount-asc">Lowest amount</option>
              </select>
            </label>

            <button type="button" className="ghost-button" onClick={resetFilters}>
              Clear filters
            </button>
          </div>

          <div className="table-meta">
            <p>{visibleCountLabel}</p>
            <p>{selectedRole === 'admin' ? 'Admin mode is active.' : 'Read-only viewer mode is active.'}</p>
          </div>

          {visibleTransactions.length ? (
            <div className="table-wrapper">
              <table className="transaction-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Amount</th>
                    {selectedRole === 'admin' ? <th>Actions</th> : null}
                  </tr>
                </thead>
                <tbody>
                  {visibleTransactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>{formatDate(transaction.date)}</td>
                      <td>{transaction.description}</td>
                      <td>{transaction.category}</td>
                      <td>
                        <span className={`type-pill type-pill--${transaction.type}`}>
                          {transaction.type}
                        </span>
                      </td>
                      <td className={transaction.type === 'income' ? 'amount-positive' : 'amount-negative'}>
                        {transaction.type === 'income' ? '+' : '-'}
                        {formatCurrency(transaction.amount)}
                      </td>
                      {selectedRole === 'admin' ? (
                        <td>
                          <div className="table-actions">
                            <button
                              type="button"
                              className="table-button"
                              onClick={() => setSelectedTransactionId(transaction.id)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="table-button table-button--danger"
                              onClick={() => handleDelete(transaction.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      ) : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <h3>{transactions.length ? 'No matching transactions' : 'No transactions available'}</h3>
              <p>
                {transactions.length
                  ? 'Try broadening the filters or clearing the search input.'
                  : 'Switch to admin mode and add the first entry to populate the ledger.'}
              </p>
            </div>
          )}
        </article>

        {selectedRole === 'admin' ? (
          <TransactionForm
            key={selectedTransaction?.id || 'new-transaction'}
            selectedTransaction={selectedTransaction}
            onSave={handleSave}
            onCancel={() => setSelectedTransactionId(null)}
          />
        ) : (
          <article className="panel role-panel">
            <p className="insight-card__label">Viewer mode</p>
            <h3>You can explore the dashboard, but editing stays disabled.</h3>
            <p>
              Switch to admin mode from the header whenever you want to add, edit, delete, or
              reset transactions.
            </p>
          </article>
        )}
      </div>
    </section>
  )
}

export default TransactionsSection
