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
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("smart_expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    if (editId !== null) {
      setExpenses(
        expenses.map((item) =>
          item.id === editId
            ? {
                ...item,
                amount: Number(amount),
                category: category,
                date: date,
                note: note || "-",
              }
            : item
        )
      );
      setEditId(null);
    } else {
      const item = {
        id: Date.now(),
        amount: Number(amount),
        category: category,
        date: date,
        note: note || "-",
      };
      setExpenses([item, ...expenses]);
    }

    setAmount("");
    setCategory("Food");
    setDate("2027-01-01");
    setNote("");
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setAmount(item.amount);
    setCategory(item.category);
    setDate(item.date);
    setNote(item.note === "-" ? "" : item.note);
  };

  const cancelEdit = () => {
    setEditId(null);
    setAmount("");
    setCategory("Food");
    setDate("2027-01-01");
    setNote("");
  };

  const deleteExpense = (id) => {
    if (editId === id) {
      cancelEdit();
    }
    setExpenses(expenses.filter((x) => x.id !== id));
  };

  const list =
    filter === "All" ? expenses : expenses.filter((x) => x.category === filter);
  const total = list.reduce((a, b) => a + b.amount, 0);
  const allTotal = expenses.reduce((a, b) => a + b.amount, 0);
  const foodTotal = expenses
    .filter((x) => x.category === "Food")
    .reduce((a, b) => a + b.amount, 0);
  const travelTotal = expenses
    .filter((x) => x.category === "Travel")
    .reduce((a, b) => a + b.amount, 0);
  const billsTotal = expenses
    .filter((x) => x.category === "Bills")
    .reduce((a, b) => a + b.amount, 0);
  const otherTotal = expenses
    .filter((x) => x.category === "Others")
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "20px auto",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Smart Expense Tracker</h1>

      <div
        style={{
          background: "#0284c7",
          color: "white",
          padding: "15px",
          borderRadius: "8px",
          marginBottom: "20px",
          textAlign: "center",
        }}
      >
        <h2>
          Total Spending ({filter}): Rs. {total}
        </h2>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#f1f5f9",
          padding: "15px",
          borderRadius: "8px",
          marginBottom: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          style={{ padding: "8px" }}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: "8px" }}
        >
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Bills">Bills</option>
          <option value="Others">Others</option>
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          require
