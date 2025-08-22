import 'chromedriver';
import { Builder, ThenableWebDriver, By, until, WebElement } from 'selenium-webdriver';
import { config } from '../config';

/**
 * Browser is a wrapper around Selenium WebDriver. It abstracts common actions such as
 * navigating to a URL, finding elements, waiting for conditions, and quitting the
 * browser. This class serves as a single point for driver management, keeping the
 * test code clean and focused on business logic.
 */
export class Browser {
  driver: ThenableWebDriver;

  constructor() {
    // Initialize the WebDriver for Chrome. Modify this line if you need to support
    // additional browsers (e.g., Firefox) or provide custom capabilities.
    this.driver = new Builder().forBrowser('chrome').build();
  }

  /**
   * Navigate to the given URL.
   *
   * @param url The URL to navigate to.
   */
  async navigate(url: string): Promise<void> {
    await this.driver.get(url);
  }

  /**
   * Find the first element matching the provided CSS selector.
   *
   * @param css CSS selector string used to locate an element.
   * @returns A WebElement promise that resolves to the located element.
   */
  find(css: string): WebElement {
    return this.driver.findElement(By.css(css));
  }

  /**
   * Wait until the element specified by the CSS selector is located and visible.
   *
   * @param css CSS selector string used to locate an element.
   * @param timeout Maximum time to wait in milliseconds. Default is 5000ms.
   */
  async waitUntilVisible(css: string, timeout: number = config.defaultTimeoutMs): Promise<void> {
    const el = await this.driver.wait(until.elementLocated(By.css(css)), timeout);
    await this.driver.wait(until.elementIsVisible(el), timeout);
  }

  /**
   * Close the browser and release all resources. Always call this method in
   * a finally block to ensure the browser shuts down even if tests fail.
   */
  async quit(): Promise<void> {
    await this.driver.quit();
  }
}