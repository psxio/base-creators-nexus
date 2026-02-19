import { Request, Response } from 'express';
import { sendResponse } from '../utils/response';
import { db } from '../config/database';

export const createPayout = async (req: Request, res: Response) => {
  const { fid } = req.user;
  const { amount, currency } = req.body;

  const user = await db.oneOrNone('SELECT id FROM users WHERE fid = $1', [fid]);
  if (!user) return sendResponse(res, 404, null, 'User not found');

  const transaction = await db.one(
    'INSERT INTO transactions (user_id, amount, currency, status) VALUES ($1, $2, $3, $4) RETURNING *',
    [user.id, amount, currency, 'pending']
  );

  return sendResponse(res, 201, transaction, 'Payout request created');
};