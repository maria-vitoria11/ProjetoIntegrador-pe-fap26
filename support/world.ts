import {
  setWorldConstructor,
  World,
  IWorldOptions
} from '@cucumber/cucumber';

import {
  chromium,
  Browser,
  Page,
  BrowserContext
} from '@playwright/test';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async iniciarNavegador() {
    this.browser = await chromium.launch({
      headless: false
    });

    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async fecharNavegador() {
    await this.browser?.close();
  }
}

setWorldConstructor(CustomWorld);