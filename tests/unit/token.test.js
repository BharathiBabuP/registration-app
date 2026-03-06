const { generateToken, verifyToken } = require('../../src/utils/token');

describe('Token Utility', () => {
  test('generates and verifies JWT token', () => {
    const payload = { userId: 1, email: 'john@example.com' };
    const token = generateToken(payload);

    expect(typeof token).toBe('string');

    const decoded = verifyToken(token);
    expect(decoded.userId).toBe(1);
    expect(decoded.email).toBe('john@example.com');
  });
});
