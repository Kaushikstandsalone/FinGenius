import mongoose from 'mongoose';

const budgetSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Education', 'Other']
  },
  amount: { type: Number, required: true }, // The target budget limit
  month: { type: Number, required: true }, // 1-12
  year: { type: Number, required: true }
}, { timestamps: true });

const Budget = mongoose.model('Budget', budgetSchema);
export default Budget;
