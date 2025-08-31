import express from 'express';
import { updateUserProfile, updateShopDetails } from '../controllers/userController.js';
import { protect, isAdmin } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Shob logged-in user nijer profile update korte parbe
router.route('/profile').put(protect, updateUserProfile);

// Shudhu matro admin shop details update korte parbe
router.route('/shop').put(protect, isAdmin, updateShopDetails);

export default router;
