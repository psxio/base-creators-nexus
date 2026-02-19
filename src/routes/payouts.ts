import { Router } from 'express';
import { createPayout } from '../controllers/payoutController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.post('/', authenticateToken, createPayout);

export default router;