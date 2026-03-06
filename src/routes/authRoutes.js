const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');

function createAuthRoutes(authController) {
  const router = express.Router();

  router.post('/register', authController.register);
  router.post('/login', authController.login);
  router.post('/logout', authController.logout);
  router.get('/profile', authMiddleware, authController.profile);

  return router;
}

module.exports = createAuthRoutes;
