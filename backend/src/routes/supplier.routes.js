import { Router } from 'express';
import { ensureRole } from '../middlewares/auth.js';
import {
  supplierDashboard,
  addProduct,
  updateOrderStatus
} from '../controllers/supplier.controller.js';

const router = Router();

router.get('/dashboard', ensureRole('supplier'), supplierDashboard);
router.post('/product', ensureRole('supplier'), addProduct);
router.post('/orders/:id/status', ensureRole('supplier'), updateOrderStatus);

export default router;
