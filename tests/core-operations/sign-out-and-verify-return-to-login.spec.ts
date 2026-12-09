import { test, expect } from '@playwright/test';

test.describe('Core customer operations', () => {
  test('Sign out and verify return to login', async ({ page }) => {
    // 1. Sign in and verify the authenticated catalog is displayed.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="title"]')).toBeVisible();

    // 2. Open the global menu, log out, and verify the login form returns.
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    await expect(page.locator('[data-test="title"]')).toHaveCount(0);
  });
});
