import { Router } from 'express';
import {
  getReviews,
  createReview,
  deleteReview,
} from '../controllers/reviewController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/', getReviews);
router.post('/', createReview);
router.delete('/:id', authenticate, deleteReview);

export default router;