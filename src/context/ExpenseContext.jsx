


import { createContext, useState, useEffect } from "react";

export const ExpenseContext = createContext();

function ExpenseProvider({ children }) {

  // 🔹 Load data from localStorage
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  // 🔹 Save data to localStorage (Promise style)
  useEffect(() => {
    new Promise((resolve) => {
      localStorage.setItem("expenses", JSON.stringify(expenses));
      resolve();
    });
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export default ExpenseProvider;
