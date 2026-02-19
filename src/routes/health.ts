import { Router } from 'express';
import { sendResponse } from '../utils/response';

const router = Router();

router.get('/', (req, res) => {
  sendResponse(res, 200, { status: 'ok', timestamp: new Date().toISOString() });
});

export default router;