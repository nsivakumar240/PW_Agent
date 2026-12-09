import { test, expect } from '@playwright/test';

test.describe('Core customer operations', () => {
  test('Sign in with valid and invalid credentials', async ({ page }) => {
    // 1. Start at the login page and verify the login form is available.
    await page.goto('https://www.saucedemo.com');
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 2. Submit an invalid password for the standard demo account.
    await username.fill('standard_user');
    await password.fill('wrong_password');
    await loginButton.click();
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // 3. Replace the password with the valid demo password and sign in.
    await password.fill('secret_sauce');
    await loginButton.click();
    await expect(page.locator('[data-test="title"]')).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  });
});
