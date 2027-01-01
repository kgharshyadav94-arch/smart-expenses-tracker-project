import React { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const CATEGORIES = ["Food", "Travel", "Bills", "Shopping", "Others"];
const COLORS = ["#2563eb", "#14b8a6", "#f59e0b", "#8b5cf6", "#64748b"];
const STORAGE_KEY = "smart-expenses";

function loadExpenses() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function today() {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

function currency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export default function App() {
  const [expenses, setExpenses] = useState(loadExpenses);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [date, setDate] = useState(today);
  const [note, setNote] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [sort, setSort] = useState("recent");
  const [chartType, setChartType] = useState("pie");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = expenses.filter((expense) => {
      const matchesSearch =
        !query ||
        expense.note.toLowerCase().includes(query) ||
        expense.category.toLowerCase().includes(query);
      return (
        matchesSearch &&
        (categoryFilter === "All" || expense.category === categoryFilter) &&
        (!fromDate || expense.date >= fromDate) &&
        (!toDate || expense.date <= toDate) &&
        (minAmount === "" || expense.amount >= Number(minAmount)) &&
        (maxAmount === "" || expense.amount <= Number(maxAmount))
      );
    });

    return [...filtered].sort((a, b) =>
      sort === "highest"
        ? b.amount - a.amount
        : new Date(b.date) - new Date(a.date) || b.createdAt - a.createdAt,
    );
  }, [expenses, search, categoryFilter, fromDate, toDate, minAmount, maxAmount, sort]);

  const categoryTotals = useMemo(
    () =>
      CATEGORIES.map((name) => ({
        name,
        value: expenses
          .filter((expense) => expense.category === name)
          .reduce((sum, expense) => sum + expense.amount, 0),
      })).filter((item) => item.value > 0),
    [expenses],
  );

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const average = expenses.length ? total / expenses.length : 0;
  const largest = expenses.length
    ? Math.max(...expenses.map((expense) => expense.amount))
    : 0;

  function addExpense(event) {
    event.preventDefault();
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0 || !date) return;

    setExpenses((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        amount: numericAmount,
        category,
        date,
        note: note.trim(),
        createdAt: Date.now(),
      },
    ]);
    setAmount("");
    setNote("");
  }

  function resetFilters() {
    setSearch("");
    setCategoryFilter("All");
    setFromDate("");
    setToDate("");
    setMinAmount("");
    setMaxAmount("");
    setSort("recent");
  }

  return (
    <div className="min-h-screen text-slate-800">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-7">
          <p className="mb-1 text-sm font-semibold text-blue-300">SMART EXPENSES</p>
          <h1 className="text-3xl font-bold">Know where your money goes.</h1>
          <p className="mt-2 text-slate-300">Track, filter, and visualize daily spending.</p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-5 py-7">
        <section className="grid gap-4 sm:grid-cols-3">
          {[
            ["Total spent", currency(total), "text-blue-600"],
            ["Average expense", currency(average), "text-teal-600"],
            ["Largest expense", currency(largest), "text-violet-600"],
          ].map(([label, value, color]) => (
            <article key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">{label}</p>
              <p className={`mt-2 text-2xl font-bold ${color}`}>{value}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[380px_1fr]">
          <form onSubmit={addExpense} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-bold">Add expense</h2>
            <label className="mb-3 block text-sm font-medium">
              Amount
              <input
                type="number"
                min="0.01"
                step="0.01"
                required
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                placeholder="0.00"
              />
            </label>
            <label className="mb-3 block text-sm font-medium">
              Category
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              >
                {CATEGORIES.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="mb-3 block text-sm font-medium">
              Date
              <input
                type="date"
                required
                max={today()}
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="mb-4 block text-sm font-medium">
              Note
              <input
                value={note}
                onChange={(event) => setNote(event.target.value)}
                maxLength={120}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                placeholder="What was this for?"
              />
            </label>
            <button className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700">
              Add expense
            </button>
          </form>

          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold">Spending distribution</h2>
              <select
                value={chartType}
                onChange={(event) => setChartType(event.target.value)}
                className="rounded-lg border border-slate-300 px-2 py-1 text-sm"
              >
                <option value="pie">Pie chart</option>
                <option value="bar">Bar chart</option>
              </select>
            </div>
            {categoryTotals.length ? (
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  {chartType === "pie" ? (
                    <PieChart>
                      <Pie data={categoryTotals} dataKey="value" nameKey="name" outerRadius={95} label>
                        {categoryTotals.map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={COLORS[CATEGORIES.indexOf(entry.name)]}
                          />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => currency(value)} />
                      <Legend />
                    </PieChart>
                  ) : (
                    <BarChart data={categoryTotals}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value) => currency(value)} />
                      <Bar dataKey="value" fill="#2563eb" radius={[5, 5, 0, 0]} />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="grid h-72 place-items-center text-slate-400">
                Add expenses to see your chart.
              </div>
            )}
          </article>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-bold">Category totals</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES.map((name) => {
              const value = expenses
                .filter((expense) => expense.category === name)
                .reduce((sum, expense) => sum + expense.amount, 0);
              return (
                <div key={name} className="rounded-lg bg-slate-50 p-3">
                  <p className="text-sm text-slate-500">{name}</p>
                  <p className="font-bold">{currency(value)}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Recent expenses</h2>
            <button onClick={resetFilters} className="text-sm font-semibold text-blue-600">
              Reset filters
            </button>
          </div>

          <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Search notes"
            />
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
            >
              <option>All</option>
              {CATEGORIES.map((item) => <option key={item}>{item}</option>)}
            </select>
            <input
              type="date"
              value={fromDate}
              onChange={(event) => setFromDate(event.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              aria-label="From date"
            />
            <input
              type="date"
              value={toDate}
              onChange={(event) => setToDate(event.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              aria-label="To date"
            />
            <input
              type="number"
              min="0"
              value={minAmount}
              onChange={(event) => setMinAmount(event.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Min amount"
            />
            <input
              type="number"
              min="0"
              value={maxAmount}
              onChange={(event) => setMaxAmount(event.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Max amount"
            />
          </div>

          <div className="mb-4 flex items-center gap-2">
            <label htmlFor="sort" className="text-sm text-slate-500">Sort:</label>
            <select
              id="sort"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
            >
              <option value="recent">Most recent</option>
              <option value="highest">Highest amount</option>
            </select>
            <span className="ml-auto text-sm text-slate-500">
              {filteredExpenses.length} entries
            </span>
          </div>

          {filteredExpenses.length ? (
            <div className="divide-y divide-slate-100">
              {filteredExpenses.map((expense) => (
                <article key={expense.id} className="flex items-center gap-4 py-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-50 font-bold text-blue-600">
                    {expense.category[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{expense.note || expense.category}</p>
                    <p className="text-sm text-slate-500">
                      {expense.category} · {expense.date}
                    </p>
                  </div>
                  <p className="font-bold">{currency(expense.amount)}</p>
                  <button
                    onClick={() =>
                      setExpenses((current) =>
                        current.filter((item) => item.id !== expense.id),
                      )
                    }
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <p className="py-12 text-center text-slate-400">
              No expenses match your filters.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
