import User from '../models/userModel.js';

// @desc    Get all pending staff requests for the admin's shop
// @route   GET /api/admin/pending-staff
// @access  Private/Admin
const getPendingStaff = async (req, res) => {
  // req.user comes from the protect middleware
  const pendingStaff = await User.find({ 
    shop: req.user.shop, 
    status: 'pending' 
  }).select('-password'); // Don't send back the password

  res.json(pendingStaff);
};

// @desc    Approve a staff member
// @route   PUT /api/admin/approve-staff/:id
// @access  Private/Admin
const approveStaff = async (req, res) => {
  const staff = await User.findById(req.params.id);

  if (staff) {
    // Ensure the staff belongs to the admin's shop
    if (staff.shop.toString() !== req.user.shop.toString()) {
      res.status(403);
      throw new Error('This staff member does not belong to your shop.');
    }

    staff.status = 'active';
    const updatedStaff = await staff.save();
    res.json({
      _id: updatedStaff._id,
      name: updatedStaff.name,
      status: updatedStaff.status,
    });
  } else {
    res.status(404);
    throw new Error('Staff member not found');
  }
};

export { getPendingStaff, approveStaff };
