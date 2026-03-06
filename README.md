# Login App E2E Sample Project

A complete sample project demonstrating modern software development, QA automation, and CI/CD with Node.js, Express, SQLite, Jest, Supertest, Selenium, and Jenkins.

## 1) Full Project Structure

```text
project-root
├── app.js
├── dockerfile
├── Jenkinsfile
├── package.json
├── README.md
├── frontend
│   └── index.html
├── scripts
│   ├── deploy-production.js
│   └── deploy-staging.js
├── src
│   ├── app.js
│   ├── server.js
│   ├── config
│   │   └── db.js
│   ├── controllers
│   │   └── authController.js
│   ├── middleware
│   │   └── authMiddleware.js
│   ├── models
│   │   └── User.js
│   ├── repositories
│   │   └── userRepository.js
│   ├── routes
│   │   └── authRoutes.js
│   ├── services
│   │   └── userService.js
│   └── utils
│       ├── password.js
│       ├── token.js
│       └── validator.js
└── tests
    ├── helpers
    │   └── createTestApp.js
    ├── unit
    │   ├── password.test.js
    │   ├── token.test.js
    │   ├── userService.test.js
    │   └── validator.test.js
    ├── integration
    │   └── auth.integration.test.js
    ├── api
    │   └── authApi.test.js
    └── selenium
        └── login.test.js
```

## 2) Application Overview

### Features
- User Registration
- User Login
- Logout
- Basic authentication with JWT
- Protected profile endpoint

### API Endpoints
- `POST /api/register`
- `POST /api/login`
- `POST /api/logout`
- `GET /api/profile` (protected)

### Registration Fields
- Name
- Email
- Password

### Login Fields
- Email
- Password

### Security
- Password hashing with `bcrypt`
- JWT token generation and verification with `jsonwebtoken`

## 3) Sample Code Files

### Register/Login/Profile Routes (`src/routes/authRoutes.js`)
```js
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);
router.get('/profile', authMiddleware, authController.profile);
```

### Password Hashing (`src/utils/password.js`)
```js
async function hashPassword(plainPassword) {
  return bcrypt.hash(plainPassword, 10);
}

async function comparePassword(plainPassword, hashedPassword) {
  return bcrypt.compare(plainPassword, hashedPassword);
}
```

### JWT Token (`src/utils/token.js`)
```js
function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}
```

### Protected Route Middleware (`src/middleware/authMiddleware.js`)
```js
const token = authHeader.split(' ')[1];
const payload = verifyToken(token);
req.user = payload;
```

## 4) Unit Tests (Jest)

Location: `tests/unit`

Included unit test files:
- `userService.test.js`
- `password.test.js`
- `token.test.js`
- `validator.test.js`

Covers:
- UserService register/login logic
- Password hashing and comparison
- Token generation and verification
- Input validation logic

Run:
```bash
npm run test:unit
```

## 5) Integration Tests (Jest + Supertest)

Location: `tests/integration/auth.integration.test.js`

Scenarios:
- Register new user
- Login with correct credentials
- Login with wrong password
- Access protected profile endpoint

Run:
```bash
npm run test:integration
```

## 6) Service/API Tests (Supertest)

Location: `tests/api/authApi.test.js`

Validates:
- Response status codes
- JSON response structure
- Error handling for invalid payload/token

Run:
```bash
npm run test:api
```

## 7) Selenium Functional Test

Location: `tests/selenium/login.test.js`

Workflow tested:
1. Open login page
2. Register new user
3. Login
4. Use dashboard/profile
5. Logout

Run:
```bash
npm run test:selenium
```

Run with visible browser (local):
```bash
SELENIUM_HEADLESS=false npm run test:selenium
```

Note: Requires Chrome/Chromium and compatible ChromeDriver in your environment.

## 8) Jenkins CI/CD Pipeline

`Jenkinsfile` uses declarative syntax and stages:
1. Checkout code
2. Install dependencies
3. Unit Test
4. Integration Test
5. API Test
6. Deploy Staging
7. Selenium Test
8. Deploy Production

Pipeline flow:
- Build
- Unit Test
- Integration Test
- API Test
- Deploy Staging
- Selenium Test
- Deploy Production

## 9) Deployment

### Staging (Local Simulation)
```bash
node app.js
```
or
```bash
npm run deploy:staging
```

### Production (Simulated)
```bash
pm2 start app.js --name login-app
```
or through script:
```bash
npm run deploy:production
```

## 10) GitHub Commands

If repository is not initialized:
```bash
git init
```

Create `.gitignore` (already included in this project), then:
```bash
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```

## 11) How To Run Locally

1. Install dependencies:
```bash
npm install
```

2. Start app:
```bash
npm start
```

3. Open in browser:
- `http://localhost:3000`

4. Run all non-UI tests:
```bash
npm test
```

5. Run Selenium test:
```bash
npm run test:selenium
```

6. Run Selenium with visible browser:
```bash
SELENIUM_HEADLESS=false npm run test:selenium
```

## 12) How To Run Jenkins Pipeline

1. Create a Jenkins pipeline job.
2. Point it to this repository (SCM).
3. Ensure Jenkins agent has:
   - Node.js 20+
   - npm
   - Chrome/Chromium + ChromeDriver (for Selenium stage)
   - PM2 (for production simulation stage)
4. Build the pipeline job.
5. Verify stage-by-stage execution in Jenkins UI.
