import { test, expect } from '../../fixtures/test-fixtures.js';
import { users } from '../../data/users.js';

test.describe('Product Page Test Suite', () => {
    
    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigate();
        await loginPage.login(users.standard.username, users.standard.password);
    });

    test('should display the inventory page', async ({ page }) => {
        await expect(page).toHaveURL('/inventory.html');
        await expect(page.locator('.inventory_list')).toBeVisible();
    });

    test('should display 6 products', async ({ productsPage }) => {
        const productCount = await productsPage.getProductCount();

        expect(productCount).toBe(6);
    });

    test('should display product names', async ({ productsPage }) => {
        const productNames = await productsPage.getProductNames();

        expect(productNames.length).toBe(6);
        expect(productNames).toContain('Sauce Labs Backpack');
    });

    test('should display valid product prices', async ({ productsPage }) => {
        const prices = await productsPage.getProductPrices();

        expect(prices.length).toBe(6);

        for (const price of prices)  {
            expect(price).toBeGreaterThan(0);
        }
    });


});