import { useContext } from 'react'
import { ExpenseContext } from '../context/ExpenseContext'
import ExpenseItem from '../components/ExpenseItem'

function ExpenseList() {
  const { expenses, deleteExpense } = useContext(ExpenseContext)

  return (
    <div className="container">
      <h1>Expense List</h1>

      {expenses.length === 0 ? (
        <p>No expenses added.</p>
      ) : (
        expenses.map(exp => (
          <ExpenseItem
            key={exp.id}
            expense={exp}
            onDelete={deleteExpense}
          />
        ))
      )}
    </div>
  )
}

export default ExpenseList
