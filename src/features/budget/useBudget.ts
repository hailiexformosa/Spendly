import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { MonthlyBudget } from '../../types/transaction'

export function useBudget(month: string) {
  const [budgets, setBudgets] =
    useLocalStorage<MonthlyBudget[]>(
      'spendly-budgets',
      [
        {
          month: '2026-12',
          limit: 600,
        },
      ],
    )

  const budget =
    budgets.find((item) => item.month === month)?.limit ?? 600

  function updateBudget(limit: number) {
    if (!Number.isFinite(limit) || limit <= 0) {
      return
    }

    setBudgets((previous) => [
      ...previous.filter((item) => item.month !== month),
      {
        month,
        limit,
      },
    ])
  }

  return {
    budget,
    updateBudget,
  }
}