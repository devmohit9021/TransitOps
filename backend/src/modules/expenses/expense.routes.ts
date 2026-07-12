import { Router } from 'express';
import * as expenseController from './expense.controller';
import { authenticate } from '../../middlewares/authenticate';
import { authorize } from '../../middlewares/authorize';

const router = Router();
router.use(authenticate);
router.use(authorize('FINANCIAL_ANALYST', 'FLEET_MANAGER'));

router.get('/', expenseController.getAll);
router.get('/breakdown', expenseController.getBreakdown);
router.get('/:id', expenseController.getById);
router.post('/', expenseController.create);

export default router;
