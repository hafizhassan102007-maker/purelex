import express from 'express';
import { getAllFeedback, createFeedback, deleteFeedbackEntry } from '../controllers/feedbackController.js';
import { checkAdminAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', checkAdminAuth, getAllFeedback);
router.post('/', createFeedback);
router.delete('/:id', checkAdminAuth, deleteFeedbackEntry);

export default router;
