import request from 'supertest';
import app from '../src/index';
import { db } from '../src/config/database';

describe('Creators Routes', () => {
  beforeAll(async () => {
    // Clean up or setup test data
    await db.none('DELETE FROM users WHERE fid = 9999');
  });

  it('should return 404 for non-existent creator', async () => {
    const response = await request(app).get('/api/creators/9999');
    expect(response.statusCode).toBe(404);
  });

  it('should return 401 for unprotected route', async () => {
    const response = await request(app).post('/api/creators/link');
    expect(response.statusCode).toBe(401);
  });
});