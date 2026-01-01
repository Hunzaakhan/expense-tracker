import { Routes, Route, Link } from 'react-router-dom'
import AddExpense from './pages/AddExpense'
import ExpenseList from './pages/ExpenseList'
import Summary from './pages/Summary'

function App() {
  return (
    <>
      <nav className="navbar">
        <h2>Expense Tracker</h2>
        <div className="nav-links">
          <Link to="/">Add</Link>
          <Link to="/list">List</Link>
          <Link to="/summary">Summary</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<AddExpense />} />
        <Route path="/list" element={<ExpenseList />} />
        <Route path="/summary" element={<Summary />} />
      </Routes>
    </>
  )
}

export default App
