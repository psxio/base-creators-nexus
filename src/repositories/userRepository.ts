import { db } from '../config/database';
import { User } from '../types';

export const userRepository = {
  findByFid: async (fid: number): Promise<User | null> => {
    return db.oneOrNone('SELECT * FROM users WHERE fid = $1', [fid]);
  },
  findByAddress: async (address: string): Promise<User | null> => {
    return db.oneOrNone('SELECT * FROM users WHERE base_address = $1', [address]);
  },
  create: async (user: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> => {
    return db.one('INSERT INTO users (fid, username, base_address, is_verified) VALUES ($1, $2, $3, $4) RETURNING *', 
      [user.fid, user.username, user.base_address, user.is_verified]);
  },
  update: async (id: number, updates: Partial<User>): Promise<User> => {
    return db.one('UPDATE users SET $1... RETURNING *', [updates]);
  },
};