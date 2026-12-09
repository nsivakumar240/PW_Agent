import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CatalogPage } from '../pages/CatalogPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test.describe('Core customer operations', () => {
  test('Browse, sort, and inspect catalog products', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const catalogPage = new CatalogPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    // 1. Sign in and verify the catalog exposes product information and sorting.
    await loginPage.goto();
    await loginPage.signIn('standard_user', 'secret_sauce');
    await expect(catalogPage.pageHeading).toBeVisible();
    await expect(catalogPage.productLink('Sauce Labs Backpack')).toBeVisible();
    await expect(catalogPage.productPrice('$29.99')).toBeVisible();
    await expect(catalogPage.sortControl).toBeVisible();

    // 2. Exercise each sort option and verify the first product follows that order.
    await catalogPage.sortBy('az');
    await expect(catalogPage.firstProductName).toHaveText('Sauce Labs Backpack');
    await catalogPage.sortBy('za');
    await expect(catalogPage.firstProductName).toHaveText('Test.allTheThings() T-Shirt (Red)');
    await catalogPage.sortBy('lohi');
    await expect(catalogPage.firstProductName).toHaveText('Sauce Labs Onesie');
    await catalogPage.sortBy('hilo');
    await expect(catalogPage.firstProductName).toHaveText('Sauce Labs Fleece Jacket');

    // 3. Inspect the backpack details and return to the catalog.
    await catalogPage.openProduct('Sauce Labs Backpack');
    await expect(productDetailsPage.productName).toHaveText('Sauce Labs Backpack');
    await expect(productDetailsPage.productDescription).toContainText('sleek, streamlined Sly Pack');
    await expect(productDetailsPage.productPrice).toHaveText('$29.99');
    await expect(productDetailsPage.addToCartButton).toBeVisible();
    await productDetailsPage.backToProducts();
    await expect(catalogPage.pageHeading).toBeVisible();
  });
});