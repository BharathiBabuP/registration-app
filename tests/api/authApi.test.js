const request = require('supertest');
const createTestApp = require('../helpers/createTestApp');

describe('API Consumer Tests: Auth', () => {
  let cleanup;
  let server;

  beforeAll(async () => {
    const setup = await createTestApp();
    cleanup = setup.cleanup;
    server = await setup.startServer();
  });

  afterAll(async () => {
    await new Promise((resolve) => server.close(resolve));
    await cleanup();
  });

  test('returns proper JSON structure on register', async () => {
    const res = await request(server).post('/api/register').send({
      name: 'API User',
      email: 'api@example.com',
      password: 'password123',
    });

    expect(res.status).toBe(201);
    expect(res.headers['content-type']).toContain('application/json');
    expect(res.body).toHaveProperty('message');
    expect(res.body).toHaveProperty('user');
    expect(res.body.user).toHaveProperty('id');
    expect(res.body.user).toHaveProperty('email', 'api@example.com');
  });

  test('returns 400 for invalid register payload', async () => {
    const res = await request(server).post('/api/register').send({
      name: '',
      email: 'bad-email',
      password: '123',
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  test('returns 401 for invalid token in profile API', async () => {
    const res = await request(server)
      .get('/api/profile')
      .set('Authorization', 'Bearer not-a-real-token');

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: 'Invalid or expired token.' });
  });

  test('returns 401 with missing token', async () => {
    const res = await request(server).get('/api/profile');

    expect(res.status).toBe(401);
    expect(res.body.error).toBe('Authorization token required.');
  });
});
