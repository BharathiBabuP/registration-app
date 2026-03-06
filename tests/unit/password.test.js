const { hashPassword, comparePassword } = require('../../src/utils/password');

describe('Password Utility', () => {
  test('hashes and validates password', async () => {
    const plain = 'mysecurepassword';
    const hash = await hashPassword(plain);

    expect(hash).not.toBe(plain);

    const match = await comparePassword(plain, hash);
    expect(match).toBe(true);
  });

  test('fails when password does not match', async () => {
    const hash = await hashPassword('password-a');
    const match = await comparePassword('password-b', hash);
    expect(match).toBe(false);
  });
});
