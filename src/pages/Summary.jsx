import { useContext } from 'react'
import { ExpenseContext } from '../context/ExpenseContext'

function Summary() {
  const { expenses } = useContext(ExpenseContext)

  let total = 0
  expenses.forEach(exp => {
    total += exp.amount
  })

  return (
    <div className="container">
      <h1>Summary</h1>
      <h2>Total Expense: Rs. {total}</h2>
    </div>
  )
}

export default Summary
