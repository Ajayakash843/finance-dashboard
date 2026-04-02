import { useStore } from "../store";
import { useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell
} from "recharts";

export default function Dashboard() {
  const { transactions, role, setRole, addTransaction } = useStore();

  const [activeTab, setActiveTab] = useState("dashboard");

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  const handleAdd = () => {
    if (!form.date || !form.amount || !form.category) return;
    addTransaction({
      ...form,
      id: Date.now(),
      amount: Number(form.amount),
    });
  };

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.category.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const categoryData = Object.values(
    transactions.reduce((acc, curr) => {
      if (!acc[curr.category]) {
        acc[curr.category] = { name: curr.category, value: 0 };
      }
      acc[curr.category].value += curr.amount;
      return acc;
    }, {})
  );

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <div className="w-60 bg-white shadow p-4 hidden md:block">
        <h2 className="text-xl font-bold mb-6">Finance</h2>

        <ul className="space-y-3">
          <li
            onClick={() => setActiveTab("dashboard")}
            className={`cursor-pointer ${activeTab === "dashboard" ? "text-blue-500 font-semibold" : "text-gray-600"}`}
          >
            Dashboard
          </li>

          <li
            onClick={() => setActiveTab("transactions")}
            className={`cursor-pointer ${activeTab === "transactions" ? "text-blue-500 font-semibold" : "text-gray-600"}`}
          >
            Transactions
          </li>

          <li
            onClick={() => setActiveTab("insights")}
            className={`cursor-pointer ${activeTab === "insights" ? "text-blue-500 font-semibold" : "text-gray-600"}`}
          >
            Insights
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-6">

        {/* Header */}
        <div className="flex justify-between">
          <h1 className="text-2xl font-bold">Finance Dashboard</h1>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border p-2 rounded"
          >
            <option>Viewer</option>
            <option>Admin</option>
          </select>
        </div>

        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <>
            {/* Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card title="Balance" value={balance} />
              <Card title="Income" value={income} />
              <Card title="Expenses" value={expense} />
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-2xl shadow">
                <h2 className="font-semibold mb-2">Spending Trend</h2>
                <LineChart width={350} height={250} data={transactions}>
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="amount" stroke="#3b82f6" />
                </LineChart>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow">
                <h2 className="font-semibold mb-2">Category Breakdown</h2>
                <PieChart width={350} height={250}>
                  <Pie data={categoryData} dataKey="value" outerRadius={80}>
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={["#3b82f6", "#10b981", "#f59e0b", "#ef4444"][i % 4]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </div>
            </div>

            {/* Add Transaction */}
            {role === "Admin" && (
              <div className="bg-white p-4 rounded-2xl shadow flex gap-2 flex-wrap">
                <input placeholder="Date" className="border p-2"
                  onChange={(e)=>setForm({...form,date:e.target.value})}/>
                <input placeholder="Amount" className="border p-2"
                  onChange={(e)=>setForm({...form,amount:e.target.value})}/>
                <input placeholder="Category" className="border p-2"
                  onChange={(e)=>setForm({...form,category:e.target.value})}/>

                <select className="border p-2"
                  onChange={(e)=>setForm({...form,type:e.target.value})}>
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>

                <button
                  onClick={handleAdd}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                  Add
                </button>
              </div>
            )}

            {/* Search + Filter */}
            <div className="bg-white p-4 rounded-2xl shadow flex gap-4">
              <input
                placeholder="Search category..."
                className="border p-2 flex-1"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                className="border p-2"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            {/* Table */}
            <div className="bg-white p-4 rounded-2xl shadow">
              <h2 className="font-bold mb-2">Transactions</h2>

              {filteredTransactions.length === 0 ? (
                <p>No data</p>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Category</th>
                      <th>Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((t) => (
                      <tr key={t.id} className="border-b">
                        <td>{t.date}</td>
                        <td>₹{t.amount}</td>
                        <td>{t.category}</td>
                        <td className={t.type==="income"?"text-green-500":"text-red-500"}>
                          {t.type}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}

        {/* TRANSACTIONS TAB */}
        {activeTab === "transactions" && (
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-bold mb-4">All Transactions</h2>

            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Category</th>
                  <th>Type</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id} className="border-b">
                    <td>{t.date}</td>
                    <td>₹{t.amount}</td>
                    <td>{t.category}</td>
                    <td>{t.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* INSIGHTS TAB */}
        {activeTab === "insights" && (
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Insights</h2>

            <p>Total Income: ₹{income}</p>
            <p>Total Expense: ₹{expense}</p>
            <p>Balance: ₹{balance}</p>
          </div>
        )}

      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h2 className="text-gray-500 text-sm">{title}</h2>
      <p className="text-2xl font-bold mt-2">₹{value}</p>
    </div>
  );
}