# TypeScript Selenium Template

This project provides a minimal template for writing Selenium automation scripts using
TypeScript. It follows the Page Object Model pattern and includes examples for
setting up the browser, defining page objects, and writing tests. This template
is designed to align with typical automation guidelines such as those provided
by Testlio.

## Structure

| Path             | Description                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| `config.ts`      | Central location for configuration values like the base URL and credentials.                                        |
| `lib/browser.ts` | Wrapper around Selenium WebDriver to initialise the browser, navigate, find elements, wait for conditions and quit. |
| `pages/`         | Contains Page Object classes that encapsulate UI elements and interactions.                                         |
| `tests/`         | Contains test scripts (e.g. `TC_001_RegisterUser.ts`).                                                              |
| `tsconfig.json`  | TypeScript compiler configuration enabling strict type checking.                                                    |
| `package.json`   | Project dependencies and scripts for running tests.                                                                 |

## Getting Started

1. **Install dependencies**: Ensure you have Node.js installed. Then run:

   ```bash
   npm install
   ```

2. **Configure**: Update `config.ts` with the base URL of your application and valid credentials.

3. **Run a test**: Execute the registration test script:

   ```bash
   npm test
   ```

You should see log output indicating whether the registration sequence succeeded.

## Notes

- The example uses Chrome via `chromedriver`. If your environment uses a different browser, adjust the `Browser` class in `lib/browser.ts` accordingly.
- Integrate a proper test runner (e.g., Mocha or Jest) and assertion library to manage suites and provide better reporting as the suite grows.
- Adopt the Page Object Model consistently for maintainability; each page class should expose high-level actions and hide locators.

Feel free to extend this template with additional pages, helper utilities, and more sophisticated tests as your automation suite grows.
