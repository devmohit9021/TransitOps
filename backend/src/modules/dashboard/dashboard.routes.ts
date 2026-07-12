import { Router } from 'express';
import * as dashboardController from './dashboard.controller';
import { authenticate } from '../../middlewares/authenticate';

const router = Router();
router.use(authenticate);

router.get('/kpis', dashboardController.getKPIs);
router.get('/revenue-overview', dashboardController.getRevenueOverview);
router.get('/analytics', dashboardController.getAnalytics);

export default router;
