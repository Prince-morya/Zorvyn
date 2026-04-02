import { useState } from 'react'
import { emptyTransactionDraft } from '../../utils/finance'
import SectionHeading from '../ui/SectionHeading'

function createDraft(selectedTransaction) {
  if (!selectedTransaction) {
    return emptyTransactionDraft
  }

  return {
    date: selectedTransaction.date,
    description: selectedTransaction.description,
    amount: String(selectedTransaction.amount),
    category: selectedTransaction.category,
    type: selectedTransaction.type,
  }
}

function TransactionForm({ selectedTransaction, onSave, onCancel }) {
  const [draft, setDraft] = useState(() => createDraft(selectedTransaction))
  const isEditing = Boolean(selectedTransaction)

  function updateDraft(field, value) {
    setDraft((currentDraft) => ({
      ...currentDraft,
      [field]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSave(draft, selectedTransaction?.id)
    setDraft(emptyTransactionDraft)
  }

  return (
    <article className="panel transaction-form-panel">
      <SectionHeading
        compact
        title={isEditing ? 'Edit transaction' : 'Add transaction'}
        description="Admin access allows direct updates to the working transaction list."
      />

      <form className="transaction-form" onSubmit={handleSubmit}>
        <label>
          <span>Date</span>
          <input
            type="date"
            value={draft.date}
            onChange={(event) => updateDraft('date', event.target.value)}
            required
          />
        </label>

        <label>
          <span>Description</span>
          <input
            type="text"
            placeholder="Salary deposit, rent, groceries..."
            value={draft.description}
            onChange={(event) => updateDraft('description', event.target.value)}
            required
          />
        </label>

        <label>
          <span>Category</span>
          <input
            type="text"
            placeholder="Income, Housing, Food..."
            value={draft.category}
            onChange={(event) => updateDraft('category', event.target.value)}
            required
          />
        </label>

        <label>
          <span>Amount</span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={draft.amount}
            onChange={(event) => updateDraft('amount', event.target.value)}
            required
          />
        </label>

        <label>
          <span>Type</span>
          <select value={draft.type} onChange={(event) => updateDraft('type', event.target.value)}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <div className="transaction-form__actions">
          <button type="submit" className="primary-button">
            {isEditing ? 'Save changes' : 'Add transaction'}
          </button>
          {isEditing ? (
            <button type="button" className="ghost-button" onClick={onCancel}>
              Cancel edit
            </button>
          ) : null}
        </div>
      </form>
    </article>
  )
}

export default TransactionForm
