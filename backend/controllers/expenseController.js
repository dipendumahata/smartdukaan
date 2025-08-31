import Expense from '../models/expenseModel.js';
import SalaryPayment from '../models/salaryPaymentModel.js'; // SalaryPayment model import korun

// @desc    Add a new expense
// @route   POST /api/expenses
const addExpense = async (req, res) => {
  const { type, amount, description, date } = req.body;

  if (!type || !amount) {
    res.status(400);
    throw new Error('Expense type and amount are required');
  }

  const expense = new Expense({
    user: req.user._id,
    type,
    amount,
    description,
    date,
  });

  const createdExpense = await expense.save();
  res.status(201).json(createdExpense);
};

// @desc    Get all expenses for a user (including salaries)
// @route   GET /api/expenses
const getExpenses = async (req, res) => {
  // 1. Fetch manual expenses (like product purchases)
  const manualExpenses = await Expense.find({ user: req.user._id });

  // 2. Fetch all salary payments and format them like expenses
  const salaryPayments = await SalaryPayment.find({ user: req.user._id }).populate('employee', 'name');
  
  const salaryExpenses = salaryPayments.map(payment => ({
    _id: payment._id, // Use payment ID as a unique key
    type: 'salary',
    amount: payment.amountPaid,
    description: `Salary paid to ${payment.employee?.name || 'an employee'}`,
    date: payment.paymentDate,
  }));

  // 3. Combine both lists
  const allExpenses = [...manualExpenses, ...salaryExpenses];

  // 4. Sort the combined list by date
  allExpenses.sort((a, b) => new Date(b.date) - new Date(a.date));

  res.json(allExpenses);
};

export { addExpense, getExpenses };
