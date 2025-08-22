import { BrowserWrapper } from '../lib/Browser';
import { examConfig } from '../config';
import { SignupPage } from '../pages/SignupPage';
import { assert, assertText } from '../utils/assert';

(async () => {
    const b = new BrowserWrapper();
    const step = (n: number, d: string) => console.log(`STEP ${n}: ${d}`);
    try {
        step(1, 'Open base URL');
        await b.goto(examConfig.baseUrl);

        step(2, 'Open signup/login page');
        // Hypothèse: lien login présent sur la home.
        await b.waitVisible("a[href='/login']");
        (await b.find("a[href='/login']")).click();

        step(3, 'Wait signup header');
        const headerEl = await b.waitVisible('.signup-form h2');
        const headerText = await headerEl.getText();
        assertText(headerText, 'New User Signup!', 'signup header');

        step(4, 'Enter name + unique email');
        const uniqueEmail = 'exam_' + Date.now() + '@example.com';
        const page = new SignupPage(b);
        await page.enterName('Exam User');
        await page.enterEmail(uniqueEmail);

        step(5, 'Click signup button');
        await page.submit();

        step(6, 'Verify account info page (simplifié)');
        // Pour un squelette: vérifier qu'un bold ou h2 apparaît ensuite.
        const bolds = await b.findAll('b');
        const texts = await Promise.all(bolds.map(el => el.getText()));
        const found = texts.some(t => /ACCOUNT|ENTER ACCOUNT INFORMATION/i.test(t));
        assert(found, 'Account info header not found');

        console.log('RESULT: PASS');
    } catch (err) {
        console.error('RESULT: FAIL', err);
    } finally {
        await b.quit();
    }
})();
