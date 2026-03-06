const request = require('supertest');
const createTestApp = require('../helpers/createTestApp');

describe('Integration: Auth API with DB', () => {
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

  test('register new user', async () => {
    const res = await request(server).post('/api/register').send({
      name: 'Integration User',
      email: 'integration@example.com',
      password: 'password123',
    });

    expect(res.status).toBe(201);
    expect(res.body.user.email).toBe('integration@example.com');
  });

  test('login with correct credentials', async () => {
    const res = await request(server).post('/api/login').send({
      email: 'integration@example.com',
      password: 'password123',
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test('login with wrong password', async () => {
    const res = await request(server).post('/api/login').send({
      email: 'integration@example.com',
      password: 'wrongpass',
    });

    expect(res.status).toBe(401);
    expect(res.body.error).toBe('Invalid credentials.');
  });

  test('access protected profile endpoint', async () => {
    const loginRes = await request(server).post('/api/login').send({
      email: 'integration@example.com',
      password: 'password123',
    });

    const token = loginRes.body.token;

    const profileRes = await request(server)
      .get('/api/profile')
      .set('Authorization', `Bearer ${token}`);

    expect(profileRes.status).toBe(200);
    expect(profileRes.body.email).toBe('integration@example.com');
    expect(profileRes.body.name).toBe('Integration User');
  });
});
