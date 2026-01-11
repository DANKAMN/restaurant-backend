const request = require('supertest');
const app = require('../server');

describe('Reservation API', () => {
  it('API health check', async () => {
    const res = await request(app).get('/api/restaurants');
    expect(res.statusCode).toBe(200);
  });
});
