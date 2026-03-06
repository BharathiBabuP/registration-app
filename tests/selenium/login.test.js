const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const createApp = require('../../src/app');

async function run() {
  const app = await createApp();
  const port = 3001;
  const baseUrl = `http://localhost:${port}`;

  const server = await new Promise((resolve) => {
    const instance = app.listen(port, '127.0.0.1', () => resolve(instance));
  });

  const options = new chrome.Options();
  const isHeadless = process.env.SELENIUM_HEADLESS !== 'false';
  if (isHeadless) {
    options.addArguments('--headless=new');
  }
  options.addArguments('--no-sandbox', '--disable-dev-shm-usage');

  const driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();

  try {
    const email = `selenium_${Date.now()}@example.com`;

    await driver.get(baseUrl);

    await driver.findElement(By.id('regName')).sendKeys('Selenium User');
    await driver.findElement(By.id('regEmail')).sendKeys(email);
    await driver.findElement(By.id('regPassword')).sendKeys('password123');
    await driver.findElement(By.id('registerBtn')).click();

    await driver.wait(until.elementLocated(By.id('status')), 5000);

    await driver.findElement(By.id('loginEmail')).sendKeys(email);
    await driver.findElement(By.id('loginPassword')).sendKeys('password123');
    await driver.findElement(By.id('loginBtn')).click();

    const dashboard = await driver.findElement(By.id('dashboard'));
    await driver.wait(async () => (await dashboard.getAttribute('class')).indexOf('hidden') === -1, 5000);

    await driver.findElement(By.id('profileBtn')).click();
    await driver.wait(until.elementTextContains(driver.findElement(By.id('status')), 'Profile loaded.'), 5000);

    await driver.findElement(By.id('logoutBtn')).click();
    await driver.wait(until.elementTextContains(driver.findElement(By.id('status')), 'Logged out.'), 5000);

    // eslint-disable-next-line no-console
    console.log('Selenium workflow passed.');
  } finally {
    await driver.quit();
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Selenium test failed:', error.message);
  process.exit(1);
});
