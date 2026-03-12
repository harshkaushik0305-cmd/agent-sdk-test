import express from 'express';
import { healthCheck, testRoute } from '../controllers/health-check.controllers';

const router = express.Router();

router.get('/healthCheck', healthCheck);
router.get('/test', testRoute);

export default router;