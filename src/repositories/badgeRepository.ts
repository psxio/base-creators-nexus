import { db } from '../config/database';
import { Badge } from '../types';

export const badgeRepository = {
  getAll: async (): Promise<Badge[]> => {
    return db.many('SELECT * FROM badges');
  },
  getById: async (id: number): Promise<Badge | null> => {
    return db.oneOrNone('SELECT * FROM badges WHERE id = $1', [id]);
  },
  claimBadge: async (userId: number, badgeId: number): Promise<void> => {
    await db.none('INSERT INTO badge_claims (user_id, badge_id) VALUES ($1, $2)', [userId, badgeId]);
  },
  hasClaimed: async (userId: number, badgeId: number): Promise<boolean> => {
    const result = await db.oneOrNone('SELECT 1 FROM badge_claims WHERE user_id = $1 AND badge_id = $2', [userId, badgeId]);
    return !!result;
  }
};