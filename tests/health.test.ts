import request from 'supertest';
import app from '../src/index';

describe('Health Endpoint', () => {
  it('should return 200 and status ok', async () => {
    const response = await request(app).get('/health');
    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe('ok');
  });
});