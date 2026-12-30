import { Printer, Pencil, Trash2 } from 'lucide-react'
import type { Transaction } from '../../types/transaction'
import {
  calculateExpenses,
  formatCurrency,
} from '../../utils/finance'
import ReceiptAnimation from './ReceiptAnimation'
import './MonthlyReceipt.css'

interface MonthlyReceiptProps {
  transactions: Transaction[]
  budget: number
  month: string
  printVersion: number
  onDelete: (id: string) => void
  onEdit: (transaction: Transaction) => void
}

function MonthlyReceipt({
  transactions,
  budget,
  month,
  printVersion,
  onDelete,
  onEdit,
}: MonthlyReceiptProps) {
  const expenses = transactions
    .filter((transaction) => transaction.type === 'expense')
    .sort((a, b) => b.date.localeCompare(a.date))

  const total = calculateExpenses(transactions)
  const withinBudget = total <= budget

  const monthLabel = new Date(
    `${month}-01T00:00:00`,
  ).toLocaleDateString('en-MT', {
    month: 'long',
    year: 'numeric',
  })

  function handleDelete(transaction: Transaction) {
    const confirmed = window.confirm(
      `Remove "${transaction.description}" from your receipt?`,
    )

    if (confirmed) {
      onDelete(transaction.id)
    }
  }

  return (
    <section
      className="monthly-receipt-machine"
      aria-label="Monthly spending receipt"
    >
      <div className="monthly-printer">
        <div className="monthly-printer-header">
          <Printer size={20} aria-hidden="true" />

          <span>SPENDLY PRINT SYSTEM</span>

          <span className="monthly-printer-status">
            ● READY
          </span>
        </div>

        <div
          className="monthly-printer-slot"
          aria-hidden="true"
        />
      </div>

      <ReceiptAnimation printVersion={printVersion}>
        <article className="monthly-receipt">
          <header className="monthly-receipt-heading">
            <h2>SPENDLY.</h2>

            <p>MONTHLY SPENDING RECEIPT</p>

            <p>{monthLabel.toUpperCase()}</p>

            <p>REF / {month.replace('-', '')}</p>
          </header>

          <div className="monthly-receipt-items">
            {expenses.length === 0 ? (
              <p className="receipt-empty">
                Nothing spent yet.
                Your story starts here.
              </p>
            ) : (
              expenses.map((transaction) => (
                <div
                  className="monthly-receipt-item"
                  key={transaction.id}
                >
                  <div className="receipt-item-description">
                    <strong>
                      {transaction.description}
                    </strong>

                    <span>
                      {transaction.category} /{' '}
                      {transaction.date.slice(8, 10)}
                    </span>
                  </div>

                  <span className="receipt-item-amount">
                    {transaction.amount.toFixed(2)}
                  </span>

                  <div className="transaction-actions">
                    <button
                      type="button"
                      className="receipt-delete"
                      aria-label={`Edit ${transaction.description}`}
                      title="Edit transaction"
                      onClick={() => onEdit(transaction)}
                    >
                      <Pencil size={15} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      className="receipt-delete"
                      aria-label={`Delete ${transaction.description}`}
                      title="Delete transaction"
                      onClick={() =>
                        handleDelete(transaction)
                      }
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="monthly-receipt-total">
            <span>TOTAL EUR</span>
            <strong>{total.toFixed(2)}</strong>
          </div>

          <div className="receipt-budget-details">
            <div>
              <span>Monthly budget</span>
              <span>{formatCurrency(budget)}</span>
            </div>

            <div>
              <span>
                {withinBudget
                  ? 'Remaining'
                  : 'Over budget by'}
              </span>

              <span>
                {formatCurrency(Math.abs(budget - total))}
              </span>
            </div>

            <div>
              <span>Expense records</span>
              <span>{expenses.length}</span>
            </div>
          </div>

          <div
            className={`monthly-budget-stamp ${
              withinBudget
                ? 'stamp-within'
                : 'stamp-over'
            }`}
          >
            {withinBudget
              ? 'WITHIN BUDGET'
              : 'OVER BUDGET'}
          </div>

          <div
            className="monthly-receipt-barcode"
            aria-hidden="true"
          />

          <footer className="monthly-receipt-footer">
            <p>EVERY PENNY TELLS A STORY.</p>
            <p>KEEP THIS RECEIPT.</p>
          </footer>
        </article>
      </ReceiptAnimation>
    </section>
  )
}

export default MonthlyReceipt