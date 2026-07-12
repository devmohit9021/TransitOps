import { Router } from 'express';
import * as maintenanceController from './maintenance.controller';
import { authenticate } from '../../middlewares/authenticate';
import { authorize } from '../../middlewares/authorize';

const router = Router();
router.use(authenticate);
router.use(authorize('FLEET_MANAGER'));

router.get('/', maintenanceController.getAll);
router.get('/:id', maintenanceController.getById);
router.post('/', maintenanceController.create);
router.patch('/:id/complete', maintenanceController.complete);
router.patch('/:id/cancel', maintenanceController.cancel);

export default router;
