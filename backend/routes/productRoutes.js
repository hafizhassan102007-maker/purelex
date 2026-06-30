import express from 'express';
import { getAllProducts, createProduct, deleteProductById } from '../controllers/productController.js';
import { checkAdminAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllProducts);
router.post('/', checkAdminAuth, createProduct);
router.delete('/:id', checkAdminAuth, deleteProductById);

export default router;
