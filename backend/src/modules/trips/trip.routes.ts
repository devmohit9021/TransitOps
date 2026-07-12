import { Router } from 'express';
import * as tripController from './trip.controller';
import { authenticate } from '../../middlewares/authenticate';
import { authorize } from '../../middlewares/authorize';

const router = Router();
router.use(authenticate);
router.use(authorize('DISPATCHER', 'FLEET_MANAGER'));

router.get('/', tripController.getAll);
router.get('/:id', tripController.getById);
router.post('/', tripController.create);
router.patch('/:id/dispatch', tripController.dispatch);
router.patch('/:id/complete', tripController.complete);
router.patch('/:id/cancel', tripController.cancel);

export default router;
