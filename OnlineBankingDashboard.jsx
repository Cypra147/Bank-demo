import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function OnlineBankingDashboard() {
  const user = { name: "D" };

  const accounts = [
    { id: 1, name: "Main Account", currency: "USD", balance: 2400.75 },
    { id: 2, name: "Savings", currency: "USD", balance: 5200.12 }
  ];

  const transactions = [
    { id: 1, name: "Money Transfer", date: "Today", amount: -50.0 },
    { id: 2, name: "Top Up", date: "Yesterday", amount: 200.0 }
  ];

  const chartData = [
    { name: "Mon", amount: 200 },
    { name: "Tue", amount: 400 },
    { name: "Wed", amount: 300 },
    { name: "Thu", amount: 500 },
    { name: "Fri", amount: 250 }
  ];

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Welcome, {user.name}</h1>

      <div className="grid gap-4">
        {accounts.map(acc => (
          <div key={acc.id} className="p-4 rounded-xl shadow bg-white">
            <div className="text-lg font-semibold">{acc.name}</div>
            <div className="text-gray-500">{acc.currency}</div>
            <div className="text-2xl font-bold mt-2">${acc.balance.toLocaleString()}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-white rounded-xl shadow">
        <h2 className="font-semibold mb-4">Balance Trend</h2>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="amount" stroke="blue" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6">
        <h2 className="font-semibold mb-2">Recent Transactions</h2>
        <ul className="space-y-2">
          {transactions.map(tx => (
            <li key={tx.id} className="p-3 bg-white shadow rounded-xl flex justify-between">
              <div>
                <div className="font-semibold">{tx.name}</div>
                <div className="text-gray-500 text-sm">{tx.date}</div>
              </div>
              <div className={"font-bold " + (tx.amount < 0 ? "text-red-500" : "text-green-500")}>
                {tx.amount < 0 ? "-" : "+"}${Math.abs(tx.amount)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
