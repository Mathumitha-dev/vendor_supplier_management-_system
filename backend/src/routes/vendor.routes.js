import { Router } from 'express';
import { ensureRole } from '../middlewares/auth.js';
import {
  vendorDashboard,
  searchProducts,
  placeOrder,
  vendorOrders
} from '../controllers/vendor.controller.js';

const router = Router();

router.get('/dashboard', ensureRole('vendor'), vendorDashboard);
router.get('/search', ensureRole('vendor'), searchProducts);
router.post('/order', ensureRole('vendor'), placeOrder);
router.get('/orders', ensureRole('vendor'), vendorOrders);

export default router;
