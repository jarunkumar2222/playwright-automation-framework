import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page Object for the SauceDemo products / inventory screen. */
export class InventoryPage extends BasePage {
  private readonly heading: Locator;
  private readonly cartBadge: Locator;
  private readonly items: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.items = page.locator('.inventory_item');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toHaveText('Products');
  }

  async itemCount(): Promise<number> {
    return this.items.count();
  }

  async addFirstItemToCart(): Promise<void> {
    await this.page.locator('button:has-text("Add to cart")').first().click();
  }

  async expectCartCount(count: string): Promise<void> {
    await expect(this.cartBadge).toHaveText(count);
  }
}
