import express from 'express';
import { addEmployee, getEmployees, getSalarySummary, paySalary } from '../controllers/employeeController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/summary').get(protect, getSalarySummary);

router.route('/')
  .post(protect, addEmployee)
  .get(protect, getEmployees);

router.route('/:id/pay').post(protect, paySalary);
export default router;
