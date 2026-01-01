function ExpenseItem({ expense, onDelete }) {
  return (
    <div className="card">
      <p><b>{expense.title}</b></p>
      <p>Rs. {expense.amount}</p>
      <p>{expense.category}</p>
      <button onClick={() => onDelete(expense.id)}>Delete</button>
    </div>
  )
}

export default ExpenseItem
