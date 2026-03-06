const UserService = require('../../src/services/userService');

describe('UserService', () => {
  test('registers new user', async () => {
    const repo = {
      findByEmail: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue({ id: 1, name: 'John', email: 'john@example.com' }),
    };

    const service = new UserService(repo);
    const result = await service.register({
      name: 'John',
      email: 'john@example.com',
      password: 'password123',
    });

    expect(result.status).toBe(201);
    expect(result.body.user.email).toBe('john@example.com');
    expect(repo.findByEmail).toHaveBeenCalledWith('john@example.com');
    expect(repo.create).toHaveBeenCalled();
  });

  test('fails registration when user already exists', async () => {
    const repo = {
      findByEmail: jest.fn().mockResolvedValue({ id: 99 }),
      create: jest.fn(),
    };

    const service = new UserService(repo);
    const result = await service.register({
      name: 'John',
      email: 'john@example.com',
      password: 'password123',
    });

    expect(result.status).toBe(409);
    expect(result.body.error).toBe('User already exists.');
  });

  test('returns token on valid login', async () => {
    const passwordUtil = require('../../src/utils/password');
    const hash = await passwordUtil.hashPassword('password123');

    const repo = {
      findByEmail: jest.fn().mockResolvedValue({
        id: 1,
        email: 'john@example.com',
        password: hash,
      }),
      create: jest.fn(),
    };

    const service = new UserService(repo);
    const result = await service.login({
      email: 'john@example.com',
      password: 'password123',
    });

    expect(result.status).toBe(200);
    expect(result.body.token).toBeTruthy();
  });

  test('rejects invalid login password', async () => {
    const passwordUtil = require('../../src/utils/password');
    const hash = await passwordUtil.hashPassword('password123');

    const repo = {
      findByEmail: jest.fn().mockResolvedValue({
        id: 1,
        email: 'john@example.com',
        password: hash,
      }),
      create: jest.fn(),
    };

    const service = new UserService(repo);
    const result = await service.login({
      email: 'john@example.com',
      password: 'wrong-password',
    });

    expect(result.status).toBe(401);
    expect(result.body.error).toBe('Invalid credentials.');
  });
});
