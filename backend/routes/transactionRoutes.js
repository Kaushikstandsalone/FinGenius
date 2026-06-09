import express from 'express';
import { 
  getExpenses, addExpense, deleteExpense, 
  getIncomes, addIncome, deleteIncome 
} from '../controllers/transactionController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/expenses')
  .get(protect, getExpenses)
  .post(protect, addExpense);

router.route('/expenses/:id')
  .delete(protect, deleteExpense);

router.route('/incomes')
  .get(protect, getIncomes)
  .post(protect, addIncome);

router.route('/incomes/:id')
  .delete(protect, deleteIncome);

export default router;
