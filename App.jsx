import React, { useState, useEffect } from "react";

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("smart_expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("2027-01-01");
  const [note, setNote] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("smart_expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;
    const item = {
      id: Date.now(),
      amount: Number(amount),
      category,
      date,
      note: note || "-"
    };
    setExpenses([item, ...expenses]);
    setAmount("");
    setNote("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((x) => x.id !== id));
  };

  const list = filter === "All" ? expenses : expenses.filter((x) => x.category === filter);
  const total = list.reduce((a, b) => a + b.amount, 0);
  const foodTotal = expenses.filter((x) => x.category === "Food").reduce((a, b) => a + b.amount, 0);
  const travelTotal = expenses.filter((x) => x.category === "Travel").reduce((a, b) => a + b.amount, 0);
  const billsTotal = expenses.filter((x) => x.category === "Bills").reduce((a, b) => a + b.amount, 0);
  const otherTotal = expenses.filter((x) => x.category === "Others").reduce((a, b) => a + b.amount, 0);
  const maxVal = Math.max(foodTotal, travelTotal, billsTotal, otherTotal, 1);

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Smart Expense Tracker</h1>

      <div style={{ background: "#0284c7", color: "#fff", padding: "15px", borderRadius: "8px", marginBottom: "20px", textAlign: "center" }}>
        <h2>Total Spending ({filter}): ₹{total}</h2>
      </div>

      <form onSubmit={addExpense} style={{ background: "#f1f5f9", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
        <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required style={{ padding: "8px", marginRight: "10px" }} />
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: "8px", marginRight: "10px" }}>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Bills">Bills</option>
          <option value="Others">Others</option>
        </select>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required style={{ padding: "8px", marginRight: "10px" }} />
        <input type="text" placeholder="Note" value={note} onChange={(e) => setNote(e.target.value)} style={{ padding: "8px", marginRight: "10px" }} />
        <button type="submit" style={{ padding: "8px 16px", background: "#16a34a", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}>Add</button>
      </form>

      <div style={{ border: "1px solid #cbd5e1", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
        <h3>Category Spending Chart</h3>
        <p>Food: ₹{foodTotal}</p>
        <div style={{ background: "#e2e8f0", height: "12px", marginBottom: "10px" }}><div style={{ width: ${(foodTotal / maxVal) * 100}%, background: "#0284c7", height: "100%" }} /></div>
        <p>Travel: ₹{travelTotal}</p>
        <div style={{ background: "#e2e8f0", height: "12px", marginBottom: "10px" }}><div style={{ width: ${(travelTotal / maxVal) * 100}%, background: "#16a34a", height: "100%" }} /></div>
        <p>Bills: ₹{billsTotal}</p>
        <div style={{ background: "#e2e8f0", height: "12px", marginBottom: "10px" }}><div style={{ width: ${(billsTotal / maxVal) * 100}%, background: "#eab308", height: "100%" }} /></div>
        <p>Others: ₹{otherTotal}</p>
        <div style={{ background: "#e2e8f0", height: "12px" }}><div style={{ widt
