import { BrowserWrapper } from '../lib/Browser';
import { examConfig } from '../config';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { assert } from '../utils/assert';

// Simplified login example (expects existing account)
// Adjust credentials via env: LOGIN_EMAIL / LOGIN_PASSWORD

(async () => {
  const b = new BrowserWrapper();
  const step = (n: number, d: string) => console.log(`STEP ${n}: ${d}`);
  try {
    const email = process.env.LOGIN_EMAIL || 'demo@example.com';
    const password = process.env.LOGIN_PASSWORD || examConfig.password;

    const home = new HomePage(b);
    const login = new LoginPage(b);

    step(1, 'Open home');
    await home.open(examConfig.baseUrl);

    step(2, 'Navigate to login');
    await home.goToLogin();

    step(3, 'Wait login header');
    await login.waitHeader();

    step(4, 'Fill credentials and submit');
    await login.login(email, password);

    step(5, 'Basic post-login check (header or indicator)');
    const candidates = await b.findAll('b');
    const texts = await Promise.all(candidates.map(c => c.getText()));
    const logged = texts.some(t => /LOGGED IN AS/i.test(t));
    assert(logged, 'Missing logged-in indicator');

    console.log('RESULT: PASS');
  } catch (e) {
    console.error('RESULT: FAIL', e);
  } finally {
    await b.quit();
  }
})();
