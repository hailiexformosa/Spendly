import { useState, useRef, useEffect } from 'react'
import type { FormEvent } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { useTransactions } from './features/transactions/useTransactions'
import { useBudget } from './features/budget/useBudget'
import TransactionForm from './features/transactions/TransactionForm'
import MonthlyReceipt from './features/receipts/MonthlyReceipt'
import SpendingBreakdown from './features/receipts/SpendingBreakdown'
import type { Transaction } from './types/transaction'
import {
  calculateIncome,
  calculateExpenses,
  calculateBalance,
  calculateRemainingBudget,
  calculateBudgetPercentage,
  filterTransactionsByMonth,
  formatCurrency,
} from './utils/finance'
import './App.css'
import './styles/transaction-actions.css'

function getCurrentMonth() {
  const today = new Date()

  return `${today.getFullYear()}-${String(
    today.getMonth() + 1,
  ).padStart(2, '0')}`
}

function App() {
  const [month, setMonth] = useState(getCurrentMonth)
  const [showForm, setShowForm] = useState(false)

  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | undefined>(undefined)

  const [editingBudget, setEditingBudget] = useState(false)
  const [budgetInput, setBudgetInput] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const [printVersion, setPrintVersion] = useState(0)

  const formContainerRef = useRef<HTMLDivElement>(null)

  const {
    transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
  } = useTransactions()

  const { budget, updateBudget } = useBudget(month)

  const monthlyTransactions = filterTransactionsByMonth(
    transactions,
    month,
  )

  const income = calculateIncome(monthlyTransactions)
  const expenses = calculateExpenses(monthlyTransactions)
  const balance = calculateBalance(monthlyTransactions)

  const remaining = calculateRemainingBudget(
    budget,
    expenses,
  )

  const percentage = calculateBudgetPercentage(
    budget,
    expenses,
  )

  const incomeTransactions = monthlyTransactions
    .filter((transaction) => transaction.type === 'income')
    .sort((a, b) => b.date.localeCompare(a.date))

  useEffect(() => {
    if (showForm) {
      formContainerRef.current
        ?.querySelector<HTMLInputElement>('input')
        ?.focus()
    }
  }, [showForm, editingTransaction])

  function handleNewTransaction() {
    setEditingTransaction(undefined)
    setShowForm(true)
    setAnnouncement('')
  }

  function handleEditTransaction(transaction: Transaction) {
    setEditingTransaction(transaction)
    setShowForm(true)
    setAnnouncement('')
  }

  function handleCloseForm() {
    setShowForm(false)
    setEditingTransaction(undefined)
  }

  function handleSaveTransaction(
    transaction: Omit<Transaction, 'id'>,
  ) {
    if (editingTransaction) {
      updateTransaction({
        ...transaction,
        id: editingTransaction.id,
      })

      setAnnouncement('Transaction updated successfully.')
    } else {
      addTransaction(transaction)

      if (transaction.type === 'expense') {
        setPrintVersion((previous) => previous + 1)
      }

      setAnnouncement('Transaction added successfully.')
    }

    handleCloseForm()
  }

  function handleDeleteTransaction(id: string) {
    deleteTransaction(id)

    if (editingTransaction?.id === id) {
      handleCloseForm()
    }

    setAnnouncement('Transaction removed.')
  }

  function handleBudgetSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    const value = Number(budgetInput)

    if (
      !Number.isFinite(value) ||
      value < 0.01 ||
      value > 1000000
    ) {
      return
    }

    updateBudget(Math.round(value * 100) / 100)
    setEditingBudget(false)
    setAnnouncement('Monthly budget updated.')
  }

  function handleMonthChange(value: string) {
    if (!value) {
      return
    }

    setMonth(value)
    handleCloseForm()
    setEditingBudget(false)
    setPrintVersion(0)
    setAnnouncement('')
  }

  return (
    <main className="spendly-dashboard">
      <header className="brand-header">
        <h1>spendly.</h1>

        <span>EST. 2026 / EUR</span>
      </header>

      <div className="dashboard-toolbar">
        <span className="eyebrow">
          PERSONAL FINANCE / MONTHLY EDITION
        </span>

        <label className="month-selector">
          Viewing

          <input
            type="month"
            value={month}
            onChange={(event) =>
              handleMonthChange(event.target.value)
            }
          />
        </label>
      </div>

      <div className="dashboard-grid">
        <section
          className="dashboard-information"
          aria-label="Financial overview"
        >
          <div className="brand-introduction">
            <span className="eyebrow">
              001 / A DIFFERENT KIND OF FINANCE
            </span>

            <h2>
              Every penny
              <br />
              <em>tells a story.</em>
            </h2>

            <p>
              A little more mindful. A little less
              complicated. Your spending, on paper.
            </p>
          </div>

          <section
            className="balance-summary"
            aria-label="Monthly balance"
          >
            <span className="summary-label">
              MONTHLY BALANCE
            </span>

            <strong className="balance-amount">
              {formatCurrency(balance)}
            </strong>

            <div className="balance-breakdown">
              <div>
                <span>Income</span>

                <strong className="income-amount">
                  +{formatCurrency(income)}
                </strong>
              </div>

              <div>
                <span>Expenses</span>

                <strong className="expense-amount">
                  −{formatCurrency(expenses)}
                </strong>
              </div>
            </div>
          </section>

          {!showForm && (
            <button
              type="button"
              className="new-transaction-button"
              onClick={handleNewTransaction}
            >
              <Plus size={20} aria-hidden="true" />
              New transaction
            </button>
          )}

          {showForm && (
            <div ref={formContainerRef}>
              <TransactionForm
                key={editingTransaction?.id ?? month}
                month={month}
                transaction={editingTransaction}
                onSubmit={handleSaveTransaction}
                onCancel={handleCloseForm}
              />
            </div>
          )}

          <aside
            className="budget-note"
            aria-label="Monthly budget"
          >
            <span className="note-label">
              NOTE TO SELF:
            </span>

            <strong className="note-amount">
              {formatCurrency(Math.abs(remaining))}
              {remaining >= 0 ? ' left!' : ' over!'}
            </strong>

            <p>
              {remaining >= 0
                ? 'Small choices make a big difference.'
                : 'Time to rethink those spending habits.'}
            </p>

            <progress
              className="budget-progress"
              value={Math.min(percentage, 100)}
              max={100}
              aria-label="Monthly budget usage"
            />

            <span className="budget-percentage">
              {percentage.toFixed(0)}% of monthly budget
              used
            </span>

            {editingBudget ? (
              <form
                className="budget-edit-form"
                onSubmit={handleBudgetSubmit}
              >
                <label htmlFor="budget-input">
                  Monthly budget (EUR)
                </label>

                <input
                  id="budget-input"
                  type="number"
                  min="0.01"
                  max="1000000"
                  step="0.01"
                  value={budgetInput}
                  onChange={(event) =>
                    setBudgetInput(event.target.value)
                  }
                  required
                />

                <div className="budget-form-actions">
                  <button type="submit">
                    Save
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setEditingBudget(false)
                    }
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                className="edit-budget-button"
                onClick={() => {
                  setBudgetInput(String(budget))
                  setEditingBudget(true)
                }}
              >
                <Pencil size={14} aria-hidden="true" />
                Edit budget
              </button>
            )}
          </aside>

          <section
            className="income-ledger"
            aria-labelledby="income-heading"
          >
            <span className="eyebrow">
              002 / MONEY IN
            </span>

            <h2 id="income-heading">
              Income ledger.
            </h2>

            {incomeTransactions.length === 0 ? (
              <p className="ledger-empty">
                No income recorded this month.
              </p>
            ) : (
              <div className="ledger-items">
                {incomeTransactions.map(
                  (transaction) => (
                    <div
                      className="ledger-item"
                      key={transaction.id}
                    >
                      <div className="ledger-description">
                        <strong>
                          {transaction.description}
                        </strong>

                        <span>
                          {transaction.category} /{' '}
                          {transaction.date}
                        </span>
                      </div>

                      <strong className="income-amount">
                        {formatCurrency(
                          transaction.amount,
                        )}
                      </strong>

                      <div className="transaction-actions">
                        <button
                          type="button"
                          className="ledger-delete"
                          aria-label={`Edit ${transaction.description}`}
                          onClick={() =>
                            handleEditTransaction(transaction)
                          }
                        >
                          <Pencil
                            size={16}
                            aria-hidden="true"
                          />
                        </button>

                        <button
                          type="button"
                          className="ledger-delete"
                          aria-label={`Delete ${transaction.description}`}
                          onClick={() => {
                            if (
                              window.confirm(
                                `Remove "${transaction.description}"?`,
                              )
                            ) {
                              handleDeleteTransaction(
                                transaction.id,
                              )
                            }
                          }}
                        >
                          <Trash2
                            size={16}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  ),
                )}
              </div>
            )}
          </section>

          <p
            className="dashboard-announcement"
            role="status"
          >
            {announcement}
          </p>
        </section>

        <div className="dashboard-receipt">
          <MonthlyReceipt
            transactions={monthlyTransactions}
            budget={budget}
            month={month}
            printVersion={printVersion}
            onDelete={handleDeleteTransaction}
            onEdit={handleEditTransaction}
          />

          <SpendingBreakdown
            transactions={monthlyTransactions}
          />
        </div>
      </div>

      <footer className="dashboard-footer">
        <span>
          SPENDLY © {new Date().getFullYear()}
        </span>

        <span>DESIGNED TO MAKE CENTS.</span>
      </footer>
    </main>
  )
}

export default App