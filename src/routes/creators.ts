import { Router } from 'express';
import { getCreatorProfile, linkWallet } from '../controllers/creatorController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.get('/:fid', getCreatorProfile);
router.post('/link', authenticateToken, linkWallet);

export default router;