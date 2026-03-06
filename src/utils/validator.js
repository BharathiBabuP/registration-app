function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateRegistration({ name, email, password }) {
  if (!name || !email || !password) {
    return { valid: false, message: 'Name, email, and password are required.' };
  }

  if (name.trim().length < 2) {
    return { valid: false, message: 'Name must be at least 2 characters.' };
  }

  if (!isEmail(email)) {
    return { valid: false, message: 'Invalid email format.' };
  }

  if (password.length < 6) {
    return { valid: false, message: 'Password must be at least 6 characters.' };
  }

  return { valid: true };
}

function validateLogin({ email, password }) {
  if (!email || !password) {
    return { valid: false, message: 'Email and password are required.' };
  }

  if (!isEmail(email)) {
    return { valid: false, message: 'Invalid email format.' };
  }

  return { valid: true };
}

module.exports = {
  validateRegistration,
  validateLogin,
};
