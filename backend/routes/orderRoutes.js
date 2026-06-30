import express from 'express';
import { getAllOrders, createOrder, sendTestOrderConfirmationEmail } from '../controllers/orderController.js';
import { checkAdminAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', checkAdminAuth, getAllOrders);
router.post('/', createOrder);
router.post('/test-email', checkAdminAuth, sendTestOrderConfirmationEmail);

export default router;
