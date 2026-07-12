import { Router } from 'express';
import * as vehicleController from './vehicle.controller';
import { authenticate } from '../../middlewares/authenticate';
import { authorize } from '../../middlewares/authorize';

const router = Router();
router.use(authenticate);

router.get('/', authorize('FLEET_MANAGER', 'DISPATCHER'), vehicleController.getAll);
router.get('/available', authorize('DISPATCHER', 'FLEET_MANAGER'), vehicleController.getAvailable);
router.get('/:id', authorize('FLEET_MANAGER', 'DISPATCHER'), vehicleController.getById);
router.post('/', authorize('FLEET_MANAGER'), vehicleController.create);
router.put('/:id', authorize('FLEET_MANAGER'), vehicleController.update);
router.patch('/:id/retire', authorize('FLEET_MANAGER'), vehicleController.retire);
router.delete('/:id', authorize('FLEET_MANAGER'), vehicleController.remove);

export default router;
