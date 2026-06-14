import { Router } from 'express';
import {
  createReservation,
  getReservations,
  updateReservationStatus,
} from '../controllers/reservationController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/', createReservation);
router.get('/', authenticate, getReservations);
router.patch('/:id/status', authenticate, updateReservationStatus);

export default router;