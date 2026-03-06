const path = require('path');
const express = require('express');
const { db, initDb } = require('./config/db');
const UserRepository = require('./repositories/userRepository');
const UserService = require('./services/userService');
const AuthController = require('./controllers/authController');
const createAuthRoutes = require('./routes/authRoutes');

async function createApp() {
  await initDb();

  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  const userRepository = new UserRepository(db);
  const userService = new UserService(userRepository);
  const authController = new AuthController(userService);

  app.use('/api', createAuthRoutes(authController));

  app.use(express.static(path.join(__dirname, '../frontend')));
  app.get('/', (_req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
  });

  app.use((err, _req, res, _next) => {
    return res.status(500).json({
      error: 'Internal server error',
      details: process.env.NODE_ENV === 'test' ? err.message : undefined,
    });
  });

  return app;
}

module.exports = createApp;
