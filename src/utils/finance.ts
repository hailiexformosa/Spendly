import type { Transaction } from '../types/transaction'

export function calculateIncome(transactions: Transaction[]): number {
  return transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0)
}

export function calculateExpenses(transactions: Transaction[]): number {
  return transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + transaction.amount, 0)
}

export function calculateBalance(transactions: Transaction[]): number {
  return calculateIncome(transactions) - calculateExpenses(transactions)
}

export function calculateRemainingBudget(
  budget: number,
  expenses: number,
): number {
  return budget - expenses
}

export function calculateBudgetPercentage(
  budget: number,
  expenses: number,
): number {
  if (budget <= 0) {
    return 0
  }

  return (expenses / budget) * 100
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-MT', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount)
}

export function filterTransactionsByMonth(
  transactions: Transaction[],
  month: string,
): Transaction[] {
  return transactions.filter(
    (transaction) => transaction.date.startsWith(month),
  )
}