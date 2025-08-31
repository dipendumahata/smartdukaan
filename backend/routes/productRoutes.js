import express from 'express';
import { 
    getProducts, 
    createProduct, 
    getProductById, 
    updateProduct,
    deleteProduct
} from '../controllers/productController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Route for getting all products and creating a new one
router.route('/')
    .get(protect, getProducts)
    .post(protect, createProduct);

// Route for getting and updating a single product by its ID
router.route('/:id')
    .get(protect, getProductById)
    .put(protect, updateProduct)
    .delete(protect, deleteProduct);

export default router;