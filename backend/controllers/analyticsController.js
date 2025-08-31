import Order from '../models/orderModel.js';
import Customer from '../models/customerModel.js';
import Product from '../models/productModel.js';

const getStats = async (req, res) => {
  try {
    const { period, month, year } = req.query;

    let startDate;
    let endDate = new Date();
    endDate.setUTCHours(23, 59, 59, 999); // Use UTC for consistency

    if (period === 'yearly') {
      startDate = new Date();
      startDate.setUTCFullYear(startDate.getUTCFullYear() - 1);
      startDate.setUTCHours(0, 0, 0, 0);
    } else if (period === 'monthly') {
      startDate = new Date();
      startDate.setUTCDate(startDate.getUTCDate() - 30);
      startDate.setUTCHours(0, 0, 0, 0);
    } else if (month && year) {
      startDate = new Date(Date.UTC(year, month - 1, 1));
      endDate = new Date(Date.UTC(year, month, 0, 23, 59, 59, 999));
    } else {
      // Default to last 30 days
      startDate = new Date();
      startDate.setUTCDate(startDate.getUTCDate() - 30);
      startDate.setUTCHours(0, 0, 0, 0);
    }

    const dateFilter = { createdAt: { $gte: startDate, $lte: endDate } };

    const orders = await Order.find({ user: req.user._id, ...dateFilter }).populate({
      path: 'orderItems.product',
      select: 'category name'
    });

    // 1. KPI Metrics
    const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);
    const totalOrders = orders.length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    const validCustomerOrders = orders.filter(order => order.customer);
    const customerIdsInPeriod = [...new Set(validCustomerOrders.map(order => order.customer.toString()))];
    
    const newCustomersCount = await Customer.countDocuments({
      user: req.user._id,
      _id: { $in: customerIdsInPeriod },
      createdAt: { $gte: startDate, $lte: endDate }
    });

    // 2. Sales Trend Data
    const salesByDate = {};
    orders.forEach(order => {
      let dateKey = (period === 'yearly') 
        ? new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', year: '2-digit', timeZone: 'UTC' })
        : new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
      if (!salesByDate[dateKey]) salesByDate[dateKey] = 0;
      salesByDate[dateKey] += order.totalPrice;
    });
    const salesTrend = Object.keys(salesByDate).map(date => ({ name: date, Sales: salesByDate[date] })).sort((a, b) => new Date(a.name) - new Date(b.name));

    // 3. Category Sales Data
    const categorySales = {};
    orders.forEach(order => {
      order.orderItems.forEach(item => {
        if (item.product) {
          const category = item.product.category || 'Uncategorized';
          if (!categorySales[category]) categorySales[category] = 0;
          categorySales[category] += item.qty * item.price;
        }
      });
    });
    const topCategories = Object.keys(categorySales).map(name => ({ name, value: categorySales[name] }));

    // 4. Top Selling Products Data
    const productSales = {};
    orders.forEach(order => {
      order.orderItems.forEach(item => {
        if (item.product) {
          const productName = item.product.name || 'Deleted Product';
          if (!productSales[productName]) {
            productSales[productName] = 0;
          }
          productSales[productName] += item.qty;
        }
      });
    });
    const topProducts = Object.keys(productSales)
      .map(name => ({ name, quantity: productSales[name] }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    // 5. Payment Method Summary
    const paymentMethodSummary = { Cash: 0, UPI: 0 };
    orders.forEach(order => {
      if (order.paymentMethod === 'Cash') {
        paymentMethodSummary.Cash += order.totalPrice;
      } else if (order.paymentMethod === 'UPI') {
        paymentMethodSummary.UPI += order.totalPrice;
      }
    });

    res.json({
      totalRevenue,
      totalOrders,
      averageOrderValue,
      newCustomers: newCustomersCount,
      salesTrend,
      topCategories,
      topProducts,
      paymentMethodSummary,
    });
  } catch (error) {
    console.error('Error in getStats controller:', error);
    res.status(500).json({ message: 'Server error while fetching stats.' });
  }
};

export { getStats };
