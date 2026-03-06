/* eslint-disable no-console */
const { execSync } = require('child_process');

console.log('Deploying to production environment...');

try {
  execSync('pm2 start app.js --name login-app || pm2 restart login-app', {
    stdio: 'inherit',
  });
  console.log('Production deployment completed via PM2.');
} catch (_error) {
  console.log('PM2 deployment command failed. Ensure PM2 is installed on production target.');
  process.exit(1);
}
