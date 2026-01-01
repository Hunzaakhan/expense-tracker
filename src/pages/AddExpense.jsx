import { useState, useContext } from 'react'
import { ExpenseContext } from '../context/ExpenseContext'

function AddExpense() {
  const { addExpense } = useContext(ExpenseContext)

  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')

  const handleSubmit = (e) => {
    e.preventDefault()

    addExpense({
      id: Date.now(),
      title,
      amount: Number(amount),
      category
    })

    setTitle('')
    setAmount('')
  }

  return (
    <div className="container">
      <h1>Add Expense</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <select onChange={(e) => setCategory(e.target.value)}>
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
        </select>

        <button>Add Expense</button>
      </form>
    </div>
  )
}

export default AddExpense
