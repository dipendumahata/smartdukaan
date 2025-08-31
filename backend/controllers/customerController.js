import Customer from '../models/customerModel.js';

// @desc    Add a new customer
// @route   POST /api/customers
const addCustomer = async (req, res) => {
  const { name, phone, address } = req.body;

  const customer = new Customer({
    name,
    phone,
    address,
    user: req.user._id,
  });

  const createdCustomer = await customer.save();
  res.status(201).json(createdCustomer);
};

// @desc    Get all customers for a user
// @route   GET /api/customers
const getCustomers = async (req, res) => {
  const customers = await Customer.find({ user: req.user._id });
  res.json(customers);
};

export { addCustomer, getCustomers };
