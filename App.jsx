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
      category: category,
      date: date,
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

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Smart Expense Tracker</h1>

      <div style={{ background: "#0284c7", color: "white", padding: "15px", borderRadius: "8px", marginBottom: "20px", textAlign: "center" }}>
        <h2>Total Spending ({filter}): Rs. {total}</h2>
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
        <button type="submit" style={{ padding: "8px 16px", background: "#16a34a", color: "white", border: "none", borderRadius: "4px" }}>Add</button>
      </form>

      <div style={{ border: "1px solid #cbd5e1", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
        <h3>Category-Wise Spending Breakdown</h3>
        <p>Food: Rs. {foodTotal}</p>
        <progress value={foodTotal} max={total || 100} style={{ width: "100%", height: "20px" }} />
        <p>Travel: Rs. {travelTotal}</p>
        <progress value={travelTotal} max={total || 100} style={{ width: "100%", height: "20px" }} />
        <p>Bills: Rs. {billsTotal}</p>
        <progress value={billsTotal} max={total || 100} style={{ width: "100%", height: "20px" }} />
        <p>Others: Rs. {otherTotal}</p>
        <progress value={otherTotal} max={total || 100} style={{ width: "100%", height: "20px" }} />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Filter by Category: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: "6px" }}>
          <option value="All">All</option>
          <option value="Food">Food</option>
         <option value="Travel">Travel</option>
          <option value="Bills">Bills</option>
          <option value="Others">Others</option>
        </select>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }} border="1" cellPadding="8">
        <thead>
          <tr style={{ background: "#0284c7", color: "white" }}>
            <th>Amount</th>
            <th>Category</th>
            <th>Date</th>
            <th>Note</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {list.map((item) => (
            <tr key={item.id}>
              <td>Rs. {item.amount}</td>
              <td>{item.category}</td>
              <td>{item.date}</td>
              <td>{item.note}</td>
              <td>
                <button onClick={() => deleteExpense(item.id)} style={{ background: "#dc2626", color: "white", border: "none", padding: "4px 8px" }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
