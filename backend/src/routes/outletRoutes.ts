import { Router } from 'express';
import { getMenuByOutlet, getOutlets } from '../controllers/outletController';

const router = Router();

router.get('/', getOutlets);
router.get('/menu/:outletId', getMenuByOutlet);

export default router;
