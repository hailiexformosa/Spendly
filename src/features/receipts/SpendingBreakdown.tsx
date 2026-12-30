import type { Transaction } from '../../types/transaction'
import {
  calculateExpenses,
  formatCurrency,
} from '../../utils/finance'
import './SpendingBreakdown.css'

interface SpendingBreakdownProps {
  transactions: Transaction[]
}

function SpendingBreakdown({
  transactions,
}: SpendingBreakdownProps) {
  const total = calculateExpenses(transactions)

  const categoryTotals = new Map<string, number>()

  transactions
    .filter((transaction) => transaction.type === 'expense')
    .forEach((transaction) => {
      const current =
        categoryTotals.get(transaction.category) ?? 0

      categoryTotals.set(
        transaction.category,
        current + transaction.amount,
      )
    })

  const categories = Array.from(
    categoryTotals,
    ([name, amount]) => ({
      name,
      amount,
      percentage: total > 0 ? (amount / total) * 100 : 0,
    }),
  ).sort((a, b) => b.amount - a.amount)

  const biggestCategory = categories[0]

  return (
    <section
      className="spending-breakdown"
      aria-labelledby="spending-breakdown-heading"
    >
      <header className="breakdown-header">
        <span className="breakdown-eyebrow">
          003 / THE SPENDING EDIT
        </span>

        <h2 id="spending-breakdown-heading">
          Where it went.
        </h2>

        <p>
          A little perspective on your spending habits.
        </p>
      </header>

      {categories.length === 0 ? (
        <p className="breakdown-empty">
          Your spending report will appear here once
          you record an expense.
        </p>
      ) : (
        <>
          <div className="breakdown-categories">
            {categories.map((category) => (
              <div
                className="breakdown-category"
                key={category.name}
              >
                <div className="breakdown-category-heading">
                  <strong>{category.name}</strong>

                  <span>
                    {formatCurrency(category.amount)}
                  </span>
                </div>

                <div
                  className="breakdown-bar"
                  aria-hidden="true"
                >
                  <div
                    className="breakdown-bar-fill"
                    style={{
                      width: `${category.percentage}%`,
                    }}
                  />
                </div>

                <span className="breakdown-percentage">
                  {category.percentage.toFixed(1)}%
                  of total spending
                </span>
              </div>
            ))}
          </div>

          <div className="breakdown-highlight">
            <span>BIGGEST SPENDING CATEGORY</span>

            <strong>{biggestCategory.name}</strong>

            <span>
              {formatCurrency(biggestCategory.amount)}
            </span>
          </div>
        </>
      )}

      <footer className="breakdown-footer">
        KNOW WHERE YOUR PENNIES GO.
      </footer>
    </section>
  )
}

export default SpendingBreakdown