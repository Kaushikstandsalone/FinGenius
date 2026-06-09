import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

// Production backend URL
const API_URL = import.meta.env.VITE_API_URL || 'https://fingenius-1.onrender.com/api';

export const FinanceProvider = ({ children }) => {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const getConfig = () => ({
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  });

  const fetchData = async () => {
    try {
      setLoading(true);

      const [expRes, incRes] = await Promise.all([
        axios.get(`${API_URL}/transactions/expenses`, getConfig()),
        axios.get(`${API_URL}/transactions/incomes`, getConfig()),
      ]);

      setExpenses(expRes.data);
      setIncomes(incRes.data);
    } catch (error) {
      console.error('Failed to fetch finance data', error);
    } finally {
      setLoading(false);
    }
  };

  const addExpense = async (expenseData) => {
    const { data } = await axios.post(
      `${API_URL}/transactions/expenses`,
      expenseData,
      getConfig()
    );

    setExpenses(
      [data, ...expenses].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      )
    );

    return data;
  };

  const addIncome = async (incomeData) => {
    const { data } = await axios.post(
      `${API_URL}/transactions/incomes`,
      incomeData,
      getConfig()
    );

    setIncomes(
      [data, ...incomes].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      )
    );

    return data;
  };

  const deleteExpense = async (id) => {
    await axios.delete(
      `${API_URL}/transactions/expenses/${id}`,
      getConfig()
    );

    setExpenses(expenses.filter((e) => e._id !== id));
  };

  const deleteIncome = async (id) => {
    await axios.delete(
      `${API_URL}/transactions/incomes/${id}`,
      getConfig()
    );

    setIncomes(incomes.filter((i) => i._id !== id));
  };

  return (
    <FinanceContext.Provider
      value={{
        expenses,
        incomes,
        loading,
        addExpense,
        addIncome,
        deleteExpense,
        deleteIncome,
        fetchData,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};