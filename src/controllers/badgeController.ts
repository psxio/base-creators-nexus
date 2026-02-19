import { Request, Response } from 'express';
import { sendResponse } from '../utils/response';
import { db } from '../config/database';
import { badgeRepository } from '../repositories/badgeRepository';
import { VerificationService } from '../services/verificationService';

export const getBadges = async (req: Request, res: Response) => {
  const badges = await badgeRepository.getAll();
  return sendResponse(res, 200, badges);
};

export const claimBadge = async (req: Request, res: Response) => {
  const { fid } = req.user; // From auth middleware
  const { badgeId } = req.body;

  const user = await db.oneOrNone('SELECT id FROM users WHERE fid = $1', [fid]);
  if (!user) return sendResponse(res, 404, null, 'User not found');

  const hasClaimed = await badgeRepository.hasClaimed(user.id, badgeId);
  if (hasClaimed) return sendResponse(res, 400, null, 'Badge already claimed');

  await badgeRepository.claimBadge(user.id, badgeId);
  return sendResponse(res, 200, null, 'Badge claimed successfully');
};