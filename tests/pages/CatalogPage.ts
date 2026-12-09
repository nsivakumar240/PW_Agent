import { type Locator, type Page } from '@playwright/test';

export class CatalogPage {
  readonly pageHeading: Locator;
  readonly sortControl: Locator;
  readonly firstProductName: Locator;

  constructor(private readonly page: Page) {
    this.pageHeading = page.getByText('Products', { exact: true });
    this.sortControl = page.getByRole('combobox', { name: 'Sort products' });
    this.firstProductName = page.locator('[data-test^="item-"][data-test$="-title-link"]').first();
  }

  productLink(name: string): Locator {
    return this.page.getByRole('button', { name: `View details for ${name}` }).first();
  }

  productPrice(price: string): Locator {
    return this.page.getByText(price, { exact: true });
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortControl.selectOption(option);
  }

  async openProduct(name: string): Promise<void> {
    await this.productLink(name).click();
  }
}