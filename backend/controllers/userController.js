import User from '../models/userModel.js';
import Shop from '../models/shopModel.js';
import generateToken from '../utils/generateToken.js';

// @desc    Update user profile (name, password)
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    if (req.body.password) {
      user.password = req.body.password; // Password will be auto-hashed by pre-save hook
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      phone: updatedUser.phone,
      role: updatedUser.role,
      shop: updatedUser.shop,
      token: generateToken(updatedUser._id), // Send back a new token
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
};

// @desc    Update shop details (shop name, address)
// @route   PUT /api/users/shop
// @access  Private/Admin
const updateShopDetails = async (req, res) => {
  const shop = await Shop.findById(req.user.shop);

  if (shop) {
    shop.shopName = req.body.shopName || shop.shopName;
    shop.shopAddress = req.body.shopAddress || shop.shopAddress;

    const updatedShop = await shop.save();
    res.json(updatedShop);
  } else {
    res.status(404);
    throw new Error('Shop not found');
  }
};

export { updateUserProfile, updateShopDetails };
