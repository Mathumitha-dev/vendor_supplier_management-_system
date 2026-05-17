import { Router } from 'express';
import { ensureAuthenticated } from '../middlewares/auth.js';
import { getOrderById } from '../controllers/order.controller.js';

const router = Router();

router.get('/:id', ensureAuthenticated, getOrderById);

export default router;
