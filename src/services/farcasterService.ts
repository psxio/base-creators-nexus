import axios from 'axios';
import { User } from '../types';

const FARCASTER_HUB_URL = process.env.FARCASTER_HUB_URL || 'https://hub.farcaster.xyz';

export class FarcasterService {
  static async getUserByFid(fid: number): Promise<User | null> {
    try {
      const response = await axios.get(`${FARCASTER_HUB_URL}/v1/user`, { params: { fid } });
      const data = response.data;
      return {
        fid: data.fid,
        username: data.username,
        base_address: '', // Placeholder, actual address requires off-chain data or specific contract call
        is_verified: false,
        created_at: new Date(),
        updated_at: new Date(),
      };
    } catch (error) {
      console.error('Farcaster API Error:', error);
      return null;
    }
  }

  static async verifySignature(fid: number, signature: string, message: string): Promise<boolean> {
    // In a real app, this would verify the signature against the Farcaster Hub's signed data
    // For this demo, we assume a mock validation
    return true;
  }
}