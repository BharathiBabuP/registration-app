const { hashPassword, comparePassword } = require('../utils/password');
const { generateToken } = require('../utils/token');
const { validateRegistration, validateLogin } = require('../utils/validator');

class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async register(payload) {
    const validation = validateRegistration(payload);
    if (!validation.valid) {
      return { status: 400, body: { error: validation.message } };
    }

    const existing = await this.userRepository.findByEmail(payload.email);
    if (existing) {
      return { status: 409, body: { error: 'User already exists.' } };
    }

    const hashed = await hashPassword(payload.password);
    const user = await this.userRepository.create({
      name: payload.name,
      email: payload.email,
      password: hashed,
    });

    return {
      status: 201,
      body: {
        message: 'User registered successfully.',
        user,
      },
    };
  }

  async login(payload) {
    const validation = validateLogin(payload);
    if (!validation.valid) {
      return { status: 400, body: { error: validation.message } };
    }

    const user = await this.userRepository.findByEmail(payload.email);
    if (!user) {
      return { status: 401, body: { error: 'Invalid credentials.' } };
    }

    const matched = await comparePassword(payload.password, user.password);
    if (!matched) {
      return { status: 401, body: { error: 'Invalid credentials.' } };
    }

    const token = generateToken({ userId: user.id, email: user.email });
    return {
      status: 200,
      body: {
        message: 'Login successful.',
        token,
      },
    };
  }

  async getProfile(userId) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      return { status: 404, body: { error: 'User not found.' } };
    }

    return {
      status: 200,
      body: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    };
  }
}

module.exports = UserService;
