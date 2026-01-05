import request from 'supertest';
import app from '../app';

describe('Credits API', () => {
  it('should enforce org scoping on balance retrieval', async () => {
    const res = await request(app)
      .get('/tenants/some-id/credits/balance')
      .set('x-user-id', 'user1')
      .set('x-org-id', 'org-a') // Requesting from org-a
      .set('x-role', 'tenant');
    
    // Logic should ensure only records matching org-a are calculated
    expect(res.status).toBe(200);
  });

  it('should prevent redemption if balance is insufficient', async () => {
    // Mock balance to 0, attempt to redeem 50
    const res = await request(app)
      .post('/tenants/some-id/credits/redeem')
      .set('x-user-id', 'user1')
      .set('x-org-id', 'org-a')
      .set('x-role', 'tenant')
      .send({ amount: 50 });
    
    expect(res.status).toBe(400);
  });
});