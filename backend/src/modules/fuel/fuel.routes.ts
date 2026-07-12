import { Router } from 'express';
import * as fuelController from './fuel.controller';
import { authenticate } from '../../middlewares/authenticate';
import { authorize } from '../../middlewares/authorize';

const router = Router();
router.use(authenticate);
router.use(authorize('FINANCIAL_ANALYST', 'FLEET_MANAGER'));

router.get('/', fuelController.getAll);
router.get('/stats', fuelController.getStats);
router.get('/:id', fuelController.getById);
router.post('/', fuelController.create);

export default router;
