const { validateRegistration, validateLogin } = require('../../src/utils/validator');

describe('Validation Utility', () => {
  test('validates registration payload', () => {
    const result = validateRegistration({
      name: 'Jane',
      email: 'jane@example.com',
      password: 'secret123',
    });

    expect(result.valid).toBe(true);
  });

  test('rejects invalid registration email', () => {
    const result = validateRegistration({
      name: 'Jane',
      email: 'bad-email',
      password: 'secret123',
    });

    expect(result.valid).toBe(false);
    expect(result.message).toBe('Invalid email format.');
  });

  test('rejects login without password', () => {
    const result = validateLogin({
      email: 'jane@example.com',
      password: '',
    });

    expect(result.valid).toBe(false);
    expect(result.message).toBe('Email and password are required.');
  });
});
