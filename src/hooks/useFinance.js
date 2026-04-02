import { useContext } from 'react'
import { FinanceContext } from '../context/financeContext'

export function useFinance() {
  const context = useContext(FinanceContext)

  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider')
  }

  return context
}
