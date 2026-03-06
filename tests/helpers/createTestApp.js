const fs = require('fs');
const path = require('path');

async function createTestApp() {
  const tempDbPath = path.join(
    __dirname,
    `test-${Date.now()}-${Math.floor(Math.random() * 10000)}.sqlite`
  );

  process.env.DB_PATH = tempDbPath;
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = 'test-secret';

  jest.resetModules();
  const createApp = require('../../src/app');
  const { db } = require('../../src/config/db');

  const app = await createApp();

  const startServer = () =>
    new Promise((resolve) => {
      const server = app.listen(0, '127.0.0.1', () => resolve(server));
    });

  const cleanup = () =>
    new Promise((resolve) => {
      db.close(() => {
        if (fs.existsSync(tempDbPath)) {
          fs.unlinkSync(tempDbPath);
        }
        resolve();
      });
    });

  return { app, startServer, cleanup };
}

module.exports = createTestApp;
