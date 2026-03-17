import { Router } from 'express';
import { protect, authorize } from '../middleware/auth';
import {
  createMenuItem,
  createOutlet,
  deleteMenuItem,
  getUsers,
  updateMenuItem,
  updateUserRole
} from '../controllers/adminController';

const router = Router();

router.use(protect, authorize('admin'));

router.post('/outlets', createOutlet);
router.post('/menu', createMenuItem);
router.put('/menu/:id', updateMenuItem);
router.delete('/menu/:id', deleteMenuItem);
router.get('/users', getUsers);
router.put('/users/:id/role', updateUserRole);

export default router;
