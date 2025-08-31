import express from 'express';
import { getPendingStaff, approveStaff } from '../controllers/adminController.js';
import { protect, isAdmin } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Shob route gulo protect ebong isAdmin middleware diye secured
router.route('/pending-staff').get(protect, isAdmin, getPendingStaff);
router.route('/approve-staff/:id').put(protect, isAdmin, approveStaff);

export default router;
