import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Education', 'Other']
  },
  date: { type: Date, required: true, default: Date.now },
  paymentMethod: { type: String, default: 'Cash' },
  notes: { type: String, default: '' },
  isRecurring: { type: Boolean, default: false },
  recurringFrequency: { type: String, enum: ['Daily', 'Weekly', 'Monthly', 'None'], default: 'None' }
}, { timestamps: true });

const Expense = mongoose.model('Expense', expenseSchema);
export default Expense;
