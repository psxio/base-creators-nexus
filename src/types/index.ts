export interface User {
  id: number;
  fid: number;
  username: string;
  base_address: string;
  is_verified: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Badge {
  id: number;
  name: string;
  description: string;
  icon_url: string;
  required_score: number;
  created_at: Date;
}

export interface BadgeClaim {
  id: number;
  user_id: number;
  badge_id: number;
  claimed_at: Date;
}

export interface Transaction {
  id: number;
  user_id: number;
  amount: string;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  tx_hash: string;
  created_at: Date;
}

export interface VerifyRequest {
  fid: number;
  signature: string;
  message: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}