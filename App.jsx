import React, { useState, useEffect } from "react";

const CATEGORIES = ["Food", "Travel", "Bills", "Shopping", "Others"];

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem("smart_expenses");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [note, setNote] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem("smart_expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0 || !date) return;

    const newExpense = {
      id: Date.now(),
      amount: parseFloat(amount),
      category,
      date,
      note: note.trim() || "-",
    };

    setExpenses([newExpense, ...expenses]);
    setAmount("");
    setNote("");
  };

  const handleDelete = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  const filteredExpenses =
    filterCategory === "All"
      ? expenses
      : expenses.filter((item) => item.category === filterCategory);

  const totalSpent = filteredExpenses.reduce((sum, item) => sum + item.amount, 0);
  const grandTotal = expenses.reduce((sum, item) => sum + item.amount, 0);

  const categoryTotals = CATEGORIES.map((cat) => {
    const total = expenses
      .filter((item) => item.category === cat)
      .reduce((sum, item) => sum + item.amount, 0);
    return { category: cat, total };
  });

  const maxCategoryAmount = Math.max(...categoryTotals.map((c) => c.total), 1);

  return (
    <div style={{ maxWidth: "850px", margin: "20px auto", padding: "20px", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#1e293b" }}>Smart Expense Tracker</h1>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", marginBottom: "20px" }}>
        <div style={{ flex: 1, minWidth: "200px", background: "#0f172a", color: "#fff", padding: "15px", borderRadius: "8px" }}>
          <div style={{ fontSize: "14px" }}>Total Overall Spending</div>
          <div style={{ fontSize: "26px", fontWeight: "bold", marginTop: "5px" }}>₹{grandTotal.toFixed(2)}</div>
        </div>
        <div style={{ flex: 1, minWidth: "200px", background: "#0284c7", color: "#fff", padding: "15px", borderRadius: "8px" }}>
          <div style={{ fontSize: "14px" }}>Filtered Total ({filterCategory})</div>
          <div style={{ fontSize: "26px", fontWeight: "bold", marginTop: "5px" }}>₹{totalSpent.toFixed(2)}</div>
        </div>
      </div>

      <form onSubmit={handleAddExpense} style={{ background: "#f8fafc", padding: "20px", borderRadius: "8px", border: "1px solid #e2e8f0", marginBottom: "25px" }}>
        <h3 style={{ marginTop: 0 }}>Add New Expense</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
          <div>
            <label style={{ display: "block", fontSize: "13px", marginBottom: "4px" }}>Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #cbd5e1" }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "13px", marginBottom: "4px" }}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #cbd5e1" }}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
