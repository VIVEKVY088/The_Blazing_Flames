import { Router } from 'express';
import {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from '../controllers/menuController.js';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();

router.get('/', getMenuItems);
router.post('/', authenticate, upload.single('image'), createMenuItem);
router.put('/:id', authenticate, upload.single('image'), updateMenuItem);
router.delete('/:id', authenticate, deleteMenuItem);

export default router;