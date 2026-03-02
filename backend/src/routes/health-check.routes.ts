import express from 'express';
import { healthCheck } from '../controllers/health-check.controllers';

const router = express.Router();

router.get('/healthCheck', healthCheck);

export default router;