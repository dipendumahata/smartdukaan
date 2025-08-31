import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';
import Customer from '../models/customerModel.js';


const addOrderItems = async (req, res) => {
  const { orderItems, paymentMethod, totalPrice, customer: customerInfo } = req.body;

  if (!customerInfo || !customerInfo.phone) {
    res.status(400);
    throw new Error('Customer phone number is required');
  }

  if (orderItems && orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  }

  // --- START: Notun Stock Validation Logic ---
  // Step 1: Check if there is enough stock for all items
  for (const item of orderItems) {
    const product = await Product.findById(item.product);
    if (!product) {
      res.status(404);
      throw new Error(`Product not found: ${item.name}`);
    }
    if (product.stock < item.qty) {
      res.status(400);
      throw new Error(`Not enough stock for ${product.name}. Only ${product.stock} left.`);
    }
  }
  // --- END: Notun Stock Validation Logic ---

  // Smart Customer Handling
  let customer;
  customer = await Customer.findOne({ user: req.user._id, phone: customerInfo.phone });
  if (!customer) {
    customer = await Customer.create({
      name: customerInfo.name,
      phone: customerInfo.phone,
      address: customerInfo.address,
      user: req.user._id,
    });
  }

  const order = new Order({
    orderItems,
    user: req.user._id,
    customer: customer._id,
    paymentMethod,
    totalPrice,
  });

  const createdOrder = await order.save();

  // Step 2: Decrease stock only after the order is successfully created
  for (const item of orderItems) {
    const product = await Product.findById(item.product);
    if (product) {
      product.stock -= item.qty;
      await product.save();
    }
  }

  res.status(201).json(createdOrder);
};

const getCustomerOrders = async (req, res) => {
    const orders = await Order.find({ customer: req.params.customerId }).sort({ createdAt: -1 });
    res.json(orders);
};

export { addOrderItems, getCustomerOrders };
