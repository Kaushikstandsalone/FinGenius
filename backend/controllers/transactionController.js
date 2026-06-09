import Expense from '../models/Expense.js';
import Income from '../models/Income.js';

// ---- EXPENSE CONTROLLERS ----

export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date, paymentMethod, notes, isRecurring, recurringFrequency } = req.body;
    const expense = new Expense({
      user: req.user._id,
      title,
      amount,
      category,
      date,
      paymentMethod,
      notes,
      isRecurring,
      recurringFrequency
    });
    const createdExpense = await expense.save();
    res.status(201).json(createdExpense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (expense && expense.user.toString() === req.user._id.toString()) {
      await expense.deleteOne();
      res.json({ message: 'Expense removed' });
    } else {
      res.status(404).json({ message: 'Expense not found or unauthorized' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ---- INCOME CONTROLLERS ----

export const getIncomes = async (req, res) => {
  try {
    const incomes = await Income.find({ user: req.user._id }).sort({ date: -1 });
    res.json(incomes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addIncome = async (req, res) => {
  try {
    const { source, amount, date, isRecurring, recurringFrequency } = req.body;
    const income = new Income({
      user: req.user._id,
      source,
      amount,
      date,
      isRecurring,
      recurringFrequency
    });
    const createdIncome = await income.save();
    res.status(201).json(createdIncome);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);
    if (income && income.user.toString() === req.user._id.toString()) {
      await income.deleteOne();
      res.json({ message: 'Income removed' });
    } else {
      res.status(404).json({ message: 'Income not found or unauthorized' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
