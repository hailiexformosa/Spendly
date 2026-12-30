import { useState } from 'react'
import type { FormEvent } from 'react'
import { Printer, X } from 'lucide-react'
import type {
  Transaction,
  TransactionType,
} from '../../types/transaction'
import {
  expenseCategories,
  incomeCategories,
} from './categories'
import './TransactionForm.css'

interface TransactionFormProps {
  month: string
  transaction?: Transaction
  onSubmit: (transaction: Omit<Transaction, 'id'>) => void
  onCancel: () => void
}

function TransactionForm({
  month,
  transaction,
  onSubmit,
  onCancel,
}: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>(
    transaction?.type ?? 'expense',
  )

  const [description, setDescription] = useState(
    transaction?.description ?? '',
  )

  const [amount, setAmount] = useState(
    transaction ? String(transaction.amount) : '',
  )

  const [category, setCategory] = useState(
    transaction?.category ?? expenseCategories[0],
  )

  const [date, setDate] = useState(
    transaction?.date ?? `${month}-01`,
  )

  const [error, setError] = useState('')

  const isEditing = Boolean(transaction)

  const categories =
    type === 'expense' ? expenseCategories : incomeCategories

  function changeType(newType: TransactionType) {
    setType(newType)

    setCategory(
      newType === 'expense'
        ? expenseCategories[0]
        : incomeCategories[0],
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const numericAmount = Number(amount)

    if (!description.trim()) {
      setError('Please enter a transaction description.')
      return
    }

    if (
      !Number.isFinite(numericAmount) ||
      numericAmount < 0.01 ||
      numericAmount > 1000000
    ) {
      setError('Please enter a valid positive amount.')
      return
    }

    if (!date || !date.startsWith(`${month}-`)) {
      setError('Please select a date within the selected month.')
      return
    }

    setError('')

    onSubmit({
      description: description.trim(),
      amount: Math.round(numericAmount * 100) / 100,
      type,
      category,
      date,
    })
  }

  return (
    <form
      className="transaction-form"
      onSubmit={handleSubmit}
      aria-label={
        isEditing ? 'Edit transaction' : 'New transaction'
      }
    >
      <div className="transaction-form-header">
        <div>
          <span className="form-eyebrow">
            {isEditing
              ? 'AMEND RECORD / 002'
              : 'NEW RECORD / 001'}
          </span>

          <h2>
            {isEditing
              ? 'Rewrite the record.'
              : 'Make it count.'}
          </h2>
        </div>

        <button
          type="button"
          className="form-close"
          onClick={onCancel}
          aria-label="Close transaction form"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <p className="form-description">
        {isEditing
          ? 'A little correction makes all the difference.'
          : "Every transaction has a story. Let's record yours."}
      </p>

      <div
        className="transaction-type"
        role="group"
        aria-label="Transaction type"
      >
        <button
          type="button"
          aria-pressed={type === 'expense'}
          onClick={() => changeType('expense')}
        >
          − Expense
        </button>

        <button
          type="button"
          aria-pressed={type === 'income'}
          onClick={() => changeType('income')}
        >
          + Income
        </button>
      </div>

      <label className="transaction-field">
        Description

        <input
          type="text"
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
          placeholder="e.g. Morning coffee"
          maxLength={100}
          required
        />
      </label>

      <label className="transaction-field">
        Amount (EUR)

        <input
          type="number"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder="0.00"
          min="0.01"
          max="1000000"
          step="0.01"
          required
        />
      </label>

      <label className="transaction-field">
        Category

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="transaction-field">
        Transaction date

        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />
      </label>

      {error && (
        <p className="transaction-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="print-button">
        <Printer size={18} aria-hidden="true" />

        {isEditing
          ? 'Save changes'
          : 'Print transaction'}
      </button>

      <p className="form-footer">
        YOUR SPENDING, ON PAPER.
      </p>
    </form>
  )
}

export default TransactionForm