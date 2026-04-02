import { useEffect, useMemo, useState } from 'react'
import { seedTransactions } from '../data/seedTransactions'
import { FinanceContext } from './financeContext'
import {
  buildCategoryBreakdown,
  buildInsights,
  buildMonthlyTrend,
  filterDefaults,
  getSummaryMetrics,
  sortTransactions,
} from '../utils/finance'

const STORAGE_KEYS = {
  transactions: 'zorvyn.transactions',
  role: 'zorvyn.role',
  theme: 'zorvyn.theme',
}

function readStoredValue(storageKey, fallbackValue) {
  const storedValue = window.localStorage.getItem(storageKey)

  if (!storedValue) {
    return fallbackValue
  }

  try {
    return JSON.parse(storedValue)
  } catch {
    return fallbackValue
  }
}

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() =>
    readStoredValue(STORAGE_KEYS.transactions, seedTransactions),
  )
  const [selectedRole, setSelectedRole] = useState(() =>
    readStoredValue(STORAGE_KEYS.role, 'viewer'),
  )
  const [theme, setTheme] = useState(() => readStoredValue(STORAGE_KEYS.theme, 'light'))
  const [filters, setFilters] = useState(filterDefaults)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.role, JSON.stringify(selectedRole))
  }, [selectedRole])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme))
    document.documentElement.dataset.theme = theme
  }, [theme])

  const summary = useMemo(() => {
    const baseSummary = getSummaryMetrics(transactions)

    return {
      ...baseSummary,
      totalBalance: baseSummary.totalIncome - baseSummary.totalExpenses,
    }
  }, [transactions])

  const monthlyTrend = useMemo(() => buildMonthlyTrend(transactions), [transactions])
  const categoryBreakdown = useMemo(() => buildCategoryBreakdown(transactions), [transactions])
  const insights = useMemo(
    () => buildInsights(transactions, monthlyTrend, categoryBreakdown, summary),
    [transactions, monthlyTrend, categoryBreakdown, summary],
  )

  const visibleTransactions = useMemo(() => {
    const normalizedSearchTerm = filters.searchTerm.trim().toLowerCase()

    const matchingTransactions = transactions.filter((transaction) => {
      const matchesType = filters.type === 'all' || transaction.type === filters.type
      const matchesSearch =
        !normalizedSearchTerm ||
        transaction.category.toLowerCase().includes(normalizedSearchTerm) ||
        transaction.description.toLowerCase().includes(normalizedSearchTerm) ||
        String(transaction.amount).includes(normalizedSearchTerm)

      return matchesType && matchesSearch
    })

    return sortTransactions(matchingTransactions, filters.sortBy)
  }, [filters, transactions])

  function updateFilters(nextFilters) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      ...nextFilters,
    }))
  }

  function resetFilters() {
    setFilters(filterDefaults)
  }

  function saveTransaction(transactionDraft, selectedTransactionId) {
    const normalizedTransaction = {
      id: selectedTransactionId || `txn-${Date.now()}`,
      date: transactionDraft.date,
      description: transactionDraft.description.trim(),
      amount: Number(transactionDraft.amount),
      category: transactionDraft.category.trim(),
      type: transactionDraft.type,
    }

    setTransactions((currentTransactions) => {
      if (!selectedTransactionId) {
        return sortTransactions([normalizedTransaction, ...currentTransactions], 'date-desc')
      }

      return currentTransactions.map((transaction) =>
        transaction.id === selectedTransactionId ? normalizedTransaction : transaction,
      )
    })
  }

  function deleteTransaction(transactionId) {
    setTransactions((currentTransactions) =>
      currentTransactions.filter((transaction) => transaction.id !== transactionId),
    )
  }

  function resetTransactions() {
    setTransactions(seedTransactions)
  }

  const contextValue = useMemo(
    () => ({
      transactions,
      visibleTransactions,
      summary,
      monthlyTrend,
      categoryBreakdown,
      insights,
      selectedRole,
      setSelectedRole,
      theme,
      setTheme,
      filters,
      updateFilters,
      resetFilters,
      saveTransaction,
      deleteTransaction,
      resetTransactions,
    }),
    [
      categoryBreakdown,
      filters,
      insights,
      monthlyTrend,
      selectedRole,
      summary,
      theme,
      transactions,
      visibleTransactions,
    ],
  )

  return <FinanceContext.Provider value={contextValue}>{children}</FinanceContext.Provider>
}
