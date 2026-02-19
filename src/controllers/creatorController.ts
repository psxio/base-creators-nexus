import { Request, Response } from 'express';
import { sendResponse } from '../utils/response';
import { db } from '../config/database';
import { VerificationService } from '../services/verificationService';

export const getCreatorProfile = async (req: Request, res: Response) => {
  const { fid } = req.params;
  const user = await db.oneOrNone('SELECT * FROM users WHERE fid = $1', [fid]);
  if (!user) return sendResponse(res, 404, null, 'User not found');
  
  return sendResponse(res, 200, user);
};

export const linkWallet = async (req: Request, res: Response) => {
  const { fid, signature, message } = req.body;
  const user = await VerificationService.verifyCreator(Number(fid), '0xBaseAddressMock');
  return sendResponse(res, 200, { message: 'Wallet linked successfully', user });
};