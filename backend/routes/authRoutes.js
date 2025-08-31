import express from 'express';
import { registerAdmin, registerStaff, loginUser } from '../controllers/authController.js';

const router = express.Router();

router.post('/register-admin', registerAdmin);
router.post('/register-staff', registerStaff);
router.post('/login', loginUser);

export default router;
