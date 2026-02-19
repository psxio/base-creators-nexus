import { Router } from 'express';
import { getBadges, claimBadge } from '../controllers/badgeController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.get('/', getBadges);
router.post('/claim', authenticateToken, claimBadge);

export default router;