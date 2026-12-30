import type { Transaction } from '../../types/transaction'

export const demoTransactions: Transaction[] = [
  {
    id: '001',
    description: 'Monthly salary',
    amount: 1500,
    type: 'income',
    category: 'Salary',
    date: '2026-12-01',
  },
  {
    id: '002',
    description: 'Weekly groceries',
    amount: 85,
    type: 'expense',
    category: 'Groceries',
    date: '2026-12-03',
  },
  {
    id: '003',
    description: 'New clothes',
    amount: 120,
    type: 'expense',
    category: 'Clothing',
    date: '2026-12-08',
  },
  {
    id: '004',
    description: 'Coffee and restaurants',
    amount: 95,
    type: 'expense',
    category: 'Coffee & Dining',
    date: '2026-12-12',
  },
  {
    id: '005',
    description: 'Transport expenses',
    amount: 60,
    type: 'expense',
    category: 'Transport',
    date: '2026-12-16',
  },
  {
    id: '006',
    description: 'Weekend activities',
    amount: 60,
    type: 'expense',
    category: 'Entertainment',
    date: '2026-12-20',
  },
]