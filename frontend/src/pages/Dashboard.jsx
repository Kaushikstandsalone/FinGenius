import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { useAuth } from '../context/AuthContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { PlusCircle, ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#ffc658', '#d0ed57', '#a4de6c'];

const Dashboard = () => {
  const { user } = useAuth();
  const { expenses, incomes, addExpense, addIncome, loading } = useFinance();
  
  const [formType, setFormType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Other');
  
  const totalIncome = incomes.reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalExpense;

  const expensesByCategory = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const pieData = Object.keys(expensesByCategory).map(key => ({
    name: key,
    value: expensesByCategory[key]
  }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formType === 'expense') {
      await addExpense({ title, amount: Number(amount), category });
    } else {
      await addIncome({ source: title, amount: Number(amount) });
    }
    setAmount('');
    setTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex items-center space-x-4 border-l-4 border-l-primary-500">
          <div className="p-3 bg-primary-100 text-primary-600 rounded-full">
            <Wallet className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Balance</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              {user.currency} {balance.toLocaleString()}
            </h3>
          </div>
        </div>
        
        <div className="glass-card p-6 flex items-center space-x-4 border-l-4 border-l-green-500">
          <div className="p-3 bg-green-100 text-green-600 rounded-full">
            <ArrowUpRight className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Income</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              {user.currency} {totalIncome.toLocaleString()}
            </h3>
          </div>
        </div>
        
        <div className="glass-card p-6 flex items-center space-x-4 border-l-4 border-l-red-500">
          <div className="p-3 bg-red-100 text-red-600 rounded-full">
            <ArrowDownRight className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Expenses</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              {user.currency} {totalExpense.toLocaleString()}
            </h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add Transaction Form */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Add Transaction</h3>
          <div className="flex space-x-4 mb-6">
            <button 
              className={`flex-1 py-2 rounded-lg font-medium transition-colors ${formType === 'expense' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'}`}
              onClick={() => setFormType('expense')}
            >
              Expense
            </button>
            <button 
              className={`flex-1 py-2 rounded-lg font-medium transition-colors ${formType === 'income' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'}`}
              onClick={() => setFormType('income')}
            >
              Income
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 dark:text-gray-300">Title / Source</label>
              <input 
                type="text" 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                className="input-field" 
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 dark:text-gray-300">Amount</label>
              <input 
                type="number" 
                value={amount} 
                onChange={e => setAmount(e.target.value)} 
                className="input-field" 
                required 
              />
            </div>
            {formType === 'expense' && (
              <div>
                <label className="block text-sm font-medium mb-1 dark:text-gray-300">Category</label>
                <select 
                  value={category} 
                  onChange={e => setCategory(e.target.value)} 
                  className="input-field"
                >
                  {['Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Education', 'Other'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            )}
            <button type="submit" className="btn-primary w-full py-2 flex items-center justify-center space-x-2">
              <PlusCircle className="w-5 h-5" />
              <span>Add {formType === 'expense' ? 'Expense' : 'Income'}</span>
            </button>
          </form>
        </div>

        {/* Charts */}
        <div className="glass-card p-6 min-h-[400px]">
          <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Expense Distribution</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip formatter={(value) => `${user.currency} ${value}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              No expense data available
            </div>
          )}
        </div>
      </div>
      
      {/* Recent Transactions List */}
      <div className="glass-card p-6">
         <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Recent Transactions</h3>
         {loading ? (
            <p className="text-gray-500">Loading...</p>
         ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-500">
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Title</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {[...expenses, ...incomes]
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .slice(0, 10)
                    .map((t, idx) => (
                    <tr key={idx} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-dark-700">
                      <td className="py-3 px-4 dark:text-gray-300">{new Date(t.date).toLocaleDateString()}</td>
                      <td className="py-3 px-4 dark:text-gray-300">{t.title || t.source}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full text-gray-600 dark:text-gray-300">
                          {t.category || 'Income'}
                        </span>
                      </td>
                      <td className={`py-3 px-4 text-right font-medium ${t.category ? 'text-red-500' : 'text-green-500'}`}>
                        {t.category ? '-' : '+'}{user.currency} {t.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
         )}
      </div>
    </div>
  );
};

export default Dashboard;
