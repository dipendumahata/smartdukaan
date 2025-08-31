import Order from '../models/orderModel.js';
import Customer from '../models/customerModel.js';
import Product from '../models/productModel.js';
import Expense from '../models/expenseModel.js';
import SalaryPayment from '../models/salaryPaymentModel.js';

// @desc    Get summary stats for the dashboard
// @route   GET /api/dashboard/stats
const getDashboardStats = async (req, res) => {
  try {
    // Dates for "Today" and "This Month"
    const todayStart = new Date();
    todayStart.setUTCHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setUTCHours(23, 59, 59, 999);
    
    const monthStart = new Date();
    monthStart.setUTCDate(1);
    monthStart.setUTCHours(0, 0, 0, 0);

    // 1. Today's Sales
    const todaysOrders = await Order.find({ user: req.user._id, createdAt: { $gte: todayStart, $lte: todayEnd } });
    const todaysSales = todaysOrders.reduce((acc, order) => acc + order.totalPrice, 0);

    // 2. This Month's Expenses
    const manualExpenses = await Expense.find({ user: req.user._id, date: { $gte: monthStart, $lte: todayEnd } });
    const salaryPayments = await SalaryPayment.find({ user: req.user._id, paymentDate: { $gte: monthStart, $lte: todayEnd } });
    const manualTotal = manualExpenses.reduce((acc, exp) => acc + exp.amount, 0);
    const salaryTotal = salaryPayments.reduce((acc, p) => acc + p.amountPaid, 0);
    const totalExpense = manualTotal + salaryTotal;

    // 3. Total Customers
    const totalCustomers = await Customer.countDocuments({ user: req.user._id });

    // 4. Low Stock Items List (Top 5)
    const lowStockProducts = await Product.find({ user: req.user._id, stock: { $lt: 10 } }).sort({ stock: 1 }).limit(5);

    // 5. Top Selling Products List (This Month)
    const monthlyOrders = await Order.find({ user: req.user._id, createdAt: { $gte: monthStart, $lte: todayEnd } })
      .populate('orderItems.product', 'name image');

    const productSales = {};
    monthlyOrders.forEach(order => {
      order.orderItems.forEach(item => {
        if(item.product) {
          const productId = item.product._id.toString();
          if (!productSales[productId]) {
            productSales[productId] = {
              _id: item.product._id,
              name: item.product.name,
              image: item.product.image,
              quantity: 0
            };
          }
          productSales[productId].quantity += item.qty;
        }
      });
    });
    const topProducts = Object.values(productSales)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);
    
    // 6. Recent Sales (last 3)
    const recentSales = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(3).populate('customer', 'name');

    res.json({
      todaysSales,
      totalExpense,
      totalCustomers,
      lowStockProducts,
      topProducts,
      recentSales,
    });
  } catch (error) {
    console.error('Error in dashboard controller:', error);
    res.status(500).json({ message: 'Server error while fetching dashboard stats.' });
  }
};

export { getDashboardStats };
