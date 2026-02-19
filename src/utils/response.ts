import { Response } from 'express';
import { ApiResponse } from '../types';

export const sendResponse = <T = any>(res: Response, statusCode: number, data?: T, message?: string) => {
  const response: ApiResponse<T> = {
    success: statusCode < 400,
    ...(data && { data }),
    ...(message && { message }),
  };
  return res.status(statusCode).(response);
};