import {
  chromium,
  firefox,
  webkit,
  Browser,
  BrowserContext,
  Page,
} from "playwright/test";

export class BrowserManager {
  static async getPage(browserType: string): Promise<Page> {
    let browser: Browser;
    switch (browserType.toLowerCase()) {
      case "chromium":
        browser = await chromium.launch({ headless: false });
        break;
      case "firefox":
        browser = await firefox.launch({ headless: false });
        break;
      case "webkit":
        browser = await webkit.launch({ headless: false });
        break;
      default:
        browser = await chromium.launch({ headless: false });
    }
    const context: BrowserContext = await browser.newContext();
    const page: Page = await context.newPage();
    return page;
  }
}
