import { Router } from 'express';
import * as driverController from './driver.controller';
import { authenticate } from '../../middlewares/authenticate';
import { authorize } from '../../middlewares/authorize';

const router = Router();
router.use(authenticate);

router.get('/', authorize('SAFETY_OFFICER', 'DISPATCHER', 'FLEET_MANAGER'), driverController.getAll);
router.get('/available', authorize('DISPATCHER', 'FLEET_MANAGER'), driverController.getAvailable);
router.get('/license-alerts', authorize('SAFETY_OFFICER', 'FLEET_MANAGER'), driverController.getLicenseAlerts);
router.get('/:id', authorize('SAFETY_OFFICER', 'DISPATCHER', 'FLEET_MANAGER'), driverController.getById);
router.post('/', authorize('SAFETY_OFFICER', 'FLEET_MANAGER'), driverController.create);
router.put('/:id', authorize('SAFETY_OFFICER', 'FLEET_MANAGER'), driverController.update);
router.patch('/:id/suspend', authorize('SAFETY_OFFICER', 'FLEET_MANAGER'), driverController.suspend);
router.patch('/:id/activate', authorize('SAFETY_OFFICER', 'FLEET_MANAGER'), driverController.activate);
router.delete('/:id', authorize('SAFETY_OFFICER', 'FLEET_MANAGER'), driverController.remove);

export default router;
