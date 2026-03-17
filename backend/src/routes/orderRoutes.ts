import { Router } from 'express';
import { protect, authorize } from '../middleware/auth';
import { createOrder, getUserOrders, getVendorOrders, updateOrderStatus } from '../controllers/orderController';

const router = Router();

router.post('/', protect, authorize('student', 'admin'), createOrder);
router.get('/my', protect, authorize('student', 'admin'), getUserOrders);
router.get('/vendor', protect, authorize('vendor', 'admin'), getVendorOrders);
router.put('/:id/status', protect, authorize('vendor', 'admin'), updateOrderStatus);

export default router;
