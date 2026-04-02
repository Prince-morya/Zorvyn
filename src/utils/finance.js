const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})

const chartCurrencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
  notation: 'compact',
})

const shortDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
})

const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
})

const monthKeyFormatter = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric',
  month: '2-digit',
  timeZone: 'UTC',
})

const monthLabelFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
})

export const filterDefaults = {
  searchTerm: '',
  type: 'all',
  sortBy: 'date-desc',
}

export const emptyTransactionDraft = {
  date: '',
  description: '',
  amount: '',
  category: '',
  type: 'expense',
}

export function formatCurrency(value) {
  return currencyFormatter.format(Number(value) || 0)
}

export function formatChartCurrency(value) {
  return chartCurrencyFormatter.format(Number(value) || 0)
}

export function formatDate(value) {
  if (!value) {
    return '—'
  }

  return shortDateFormatter.format(new Date(value))
}

export function formatMonthLabel(value) {
  return monthFormatter.format(new Date(value))
}

export function getMonthKey(value) {
  return monthKeyFormatter.format(new Date(value))
}

export function sortTransactions(transactions, sortBy) {
  const sortedTransactions = [...transactions]

  sortedTransactions.sort((leftTransaction, rightTransaction) => {
    if (sortBy === 'amount-asc') {
      return leftTransaction.amount - rightTransaction.amount
    }

    if (sortBy === 'amount-desc') {
      return rightTransaction.amount - leftTransaction.amount
    }

    if (sortBy === 'date-asc') {
      return new Date(leftTransaction.date) - new Date(rightTransaction.date)
    }

    return new Date(rightTransaction.date) - new Date(leftTransaction.date)
  })

  return sortedTransactions
}

export function getSummaryMetrics(transactions) {
  return transactions.reduce(
    (summary, transaction) => {
      if (transaction.type === 'income') {
        summary.totalIncome += transaction.amount
      } else {
        summary.totalExpenses += transaction.amount
      }

      return summary
    },
    {
      totalIncome: 0,
      totalExpenses: 0,
      totalBalance: 0,
    },
  )
}

export function buildMonthlyTrend(transactions) {
  if (!transactions.length) {
    return []
  }

  const groupedTransactions = new Map()

  transactions
    .slice()
    .sort((leftTransaction, rightTransaction) => new Date(leftTransaction.date) - new Date(rightTransaction.date))
    .forEach((transaction) => {
      const monthKey = getMonthKey(transaction.date)
      const existingMonth = groupedTransactions.get(monthKey)

      if (existingMonth) {
        existingMonth[transaction.type] += transaction.amount
        return
      }

      groupedTransactions.set(monthKey, {
        monthKey,
        month: monthLabelFormatter.format(new Date(transaction.date)),
        income: transaction.type === 'income' ? transaction.amount : 0,
        expense: transaction.type === 'expense' ? transaction.amount : 0,
      })
    })

  let runningBalance = 0

  return [...groupedTransactions.values()].map((month) => {
    const net = month.income - month.expense
    runningBalance += net

    return {
      ...month,
      net,
      balance: runningBalance,
    }
  })
}

export function buildCategoryBreakdown(transactions) {
  const categoryTotals = transactions.reduce((totals, transaction) => {
    if (transaction.type !== 'expense') {
      return totals
    }

    totals[transaction.category] = (totals[transaction.category] || 0) + transaction.amount
    return totals
  }, {})

  return Object.entries(categoryTotals)
    .map(([category, amount]) => ({
      category,
      amount,
    }))
    .sort((leftCategory, rightCategory) => rightCategory.amount - leftCategory.amount)
}

export function buildInsights(transactions, monthlyTrend, categoryBreakdown, summary) {
  if (!transactions.length) {
    return {
      highestSpendingCategory: null,
      monthlyComparison: 'Add a few transactions to unlock spending comparisons.',
      observations: ['No transactions yet. Start with income or regular spending to build the dashboard.'],
    }
  }

  const highestSpendingCategory = categoryBreakdown[0] || null
  const latestMonth = monthlyTrend[monthlyTrend.length - 1]
  const previousMonth = monthlyTrend[monthlyTrend.length - 2]

  let monthlyComparison = 'Only one month of data is available right now.'

  if (latestMonth && previousMonth) {
    const spendingDifference = latestMonth.expense - previousMonth.expense
    const comparisonDirection = spendingDifference >= 0 ? 'up' : 'down'
    const baseAmount = previousMonth.expense || 1
    const changePercentage = Math.abs((spendingDifference / baseAmount) * 100).toFixed(1)

    monthlyComparison = `${formatMonthLabel(latestMonth.monthKey)} spending is ${comparisonDirection} ${changePercentage}% compared with ${formatMonthLabel(previousMonth.monthKey)}.`
  }

  const savingsRate = summary.totalIncome
    ? ((summary.totalIncome - summary.totalExpenses) / summary.totalIncome) * 100
    : 0

  const observations = []

  if (highestSpendingCategory) {
    observations.push(
      `${highestSpendingCategory.category} is the largest expense bucket at ${formatCurrency(highestSpendingCategory.amount)}.`,
    )
  }

  if (savingsRate >= 20) {
    observations.push(`Savings rate is ${savingsRate.toFixed(1)}%, which is a healthy cushion.`)
  } else if (savingsRate > 0) {
    observations.push(`Savings rate is ${savingsRate.toFixed(1)}%; trimming recurring costs could improve it.`)
  } else {
    observations.push('Expenses are outpacing income, so the current period is operating at a deficit.')
  }

  const expenseTransactions = transactions.filter((transaction) => transaction.type === 'expense')

  if (expenseTransactions.length >= 3) {
    const averageExpense =
      expenseTransactions.reduce((total, transaction) => total + transaction.amount, 0) /
      expenseTransactions.length

    observations.push(`Average expense transaction size is ${formatCurrency(averageExpense)}.`)
  }

  return {
    highestSpendingCategory,
    monthlyComparison,
    observations,
  }
}

export function downloadFile(content, filename, type) {
  const fileBlob = new Blob([content], { type })
  const objectUrl = URL.createObjectURL(fileBlob)
  const link = document.createElement('a')

  link.href = objectUrl
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()

  URL.revokeObjectURL(objectUrl)
}

export function exportTransactionsAsCsv(transactions) {
  const header = ['Date', 'Description', 'Category', 'Type', 'Amount']
  const rows = transactions.map((transaction) => [
    transaction.date,
    transaction.description,
    transaction.category,
    transaction.type,
    transaction.amount,
  ])

  const csvContent = [header, ...rows]
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
    .join('\n')

  downloadFile(csvContent, 'transactions.csv', 'text/csv;charset=utf-8;')
}

export function exportTransactionsAsJson(transactions) {
  downloadFile(JSON.stringify(transactions, null, 2), 'transactions.json', 'application/json')
}
