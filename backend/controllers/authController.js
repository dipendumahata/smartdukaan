import User from '../models/userModel.js';
import Shop from '../models/shopModel.js';
import generateToken from '../utils/generateToken.js';

// @desc    Register a new admin and their shop
// @route   POST /api/auth/register-admin
const registerAdmin = async (req, res) => {
  const { name, phone, password, shopName, shopAddress } = req.body;

  const userExists = await User.findOne({ phone });
  if (userExists) {
    res.status(400);
    throw new Error('User with this phone number already exists');
  }

  // Step 1: Create the admin user first, but without a shop link yet
  const adminUser = new User({
    name,
    phone,
    password,
    role: 'admin',
    status: 'active', // Admin is active by default
    shop: null, // We'll add this after creating the shop
  });

  // Step 2: Create the new shop, linking it to the new admin's future ID
  const newShop = new Shop({
    owner: adminUser._id,
    shopName,
    shopAddress,
  });
  await newShop.save();

  // Step 3: Now, link the shop back to the admin user and save the user
  adminUser.shop = newShop._id;
  await adminUser.save();

  res.status(201).json({
    _id: adminUser._id,
    name: adminUser.name,
    phone: adminUser.phone,
    role: adminUser.role,
    shop: newShop,
    token: generateToken(adminUser._id),
  });
};

// @desc    Register a new staff member (manager or biller)
// @route   POST /api/auth/register-staff
const registerStaff = async (req, res) => {
  const { name, phone, password, role, shopId } = req.body;

  const userExists = await User.findOne({ phone });
  if (userExists) {
    res.status(400);
    throw new Error('User with this phone number already exists');
  }

  const shopExists = await Shop.findById(shopId);
  if (!shopExists) {
    res.status(404);
    throw new Error('Shop not found');
  }

  const staffUser = await User.create({
    name,
    phone,
    password,
    role, // 'manager' or 'biller'
    status: 'pending', // Staff are pending by default
    shop: shopId,
  });

  res.status(201).json({
    message: 'Registration request sent. Waiting for admin approval.',
    user: {
        _id: staffUser._id,
        name: staffUser.name,
        role: staffUser.role,
    }
  });
};

// @desc    Login user
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
  const { phone, password } = req.body;
  const user = await User.findOne({ phone }).populate('shop');

  if (user && (await user.matchPassword(password))) {
    if (user.status === 'pending') {
      res.status(403); // Forbidden
      throw new Error('Your account is not yet approved by the admin.');
    }

    res.json({
      _id: user._id,
      name: user.name,
      phone: user.phone,
      role: user.role,
      status: user.status,
      shop: user.shop,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid phone number or password');
  }
};

export { registerAdmin, registerStaff, loginUser };
