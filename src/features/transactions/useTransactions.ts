import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { Transaction } from '../../types/transaction'
import { demoTransactions } from './demoTransactions'

export function useTransactions() {
  const [transactions, setTransactions] =
    useLocalStorage<Transaction[]>(
      'spendly-transactions',
      demoTransactions,
    )

  function addTransaction(transaction: Omit<Transaction, 'id'>) {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
    }

    setTransactions((previous) => [
      newTransaction,
      ...previous,
    ])
  }

  function deleteTransaction(id: string) {
    setTransactions((previous) =>
      previous.filter((transaction) => transaction.id !== id),
    )
  }

  function updateTransaction(updatedTransaction: Transaction) {
    setTransactions((previous) =>
      previous.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? updatedTransaction
          : transaction,
      ),
    )
  }

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
  }
}