import { Request, Response, NextFunction } from 'express';
import jwt from 'webtoken';
import { ApiResponse } from '../types';
import { db } from '../config/database';

export const authenticateToken = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).({ success: false, error: 'Access token required' } as ApiResponse);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as { fid: number };
    const user = await db.oneOrNone('SELECT * FROM users WHERE fid = $1', [decoded.fid]);
    
    if (!user) {
      return res.status(404).({ success: false, error: 'User not found' } as ApiResponse);
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(403).({ success: false, error: 'Invalid or expired token' } as ApiResponse);
  }
};