import express from 'express';
import { addOrderItems, getCustomerOrders } from '../controllers/orderController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, addOrderItems);
router.route('/customer/:customerId').get(protect, getCustomerOrders); 

export default router;
