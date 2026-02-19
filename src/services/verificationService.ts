import { db } from '../config/database';
import { userRepository } from '../repositories/userRepository';
import { FarcasterService } from './farcasterService';
import { User } from '../types';

export class VerificationService {
  static async verifyCreator(fid: number, baseAddress: string): Promise<User> {
    const user = await userRepository.findByFid(fid);

    if (user) {
      // Update address if changed
      if (user.base_address !== baseAddress) {
        return userRepository.update(user.id, { base_address: baseAddress, is_verified: true });
      }
      return user;
    }

    // Create new user
    return userRepository.create({ fid, username: 'unknown', base_address: baseAddress, is_verified: true });
  }

  static async checkReputation(fid: number): Promise<number> {
    // Calculate score based on transactions and claims
    const transactions = await db.any('SELECT COUNT(*) as count FROM transactions WHERE user_id = (SELECT id FROM users WHERE fid = $1)', [fid]);
    return transactions.length * 10;
  }
}