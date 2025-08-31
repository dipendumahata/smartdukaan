import express from 'express';
import { addCustomer, getCustomers } from '../controllers/customerController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, addCustomer)
  .get(protect, getCustomers);

export default router;
