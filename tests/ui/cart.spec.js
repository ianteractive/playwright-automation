import { test, expect } from '../../fixtures/test-fixtures.js';
import { products } from '../../data/products.js';

test.describe('Shopping Test Suite', () => {
    
    test('should navigate to the shopping cart', async ({ authenticatedUser, cartPage, page }) => {
        await cartPage.navigate();

        await expect(page).toHaveURL(/cart.html/);

    });

    test('should display the selected product', async ({ productInCart, cartPage }) => {
        await cartPage.navigate();

        const productNames = await cartPage.getProductNames();
        
        expect(productNames).toContain(products.backpack);
    });

    test('should display one cart item', async ({ productInCart, cartPage }) => {
        await cartPage.navigate();

        const itemCount = await cartPage.getCartItemCount();

        expect(itemCount).toBe(1);
    });

    test('should display product quantity as one', async ({ productInCart, cartPage }) => {
        await cartPage.navigate();

        const quantity = await cartPage.getProductQuantity();

        expect(quantity).toBe(1);
    });

    test('should display the correct product price', async ({ productInCart, cartPage }) => {
        await cartPage.navigate();

        const price = await cartPage.getProductPrice();

        expect(price).toBe(29.99);
    });

    test('should display empty cart', async ({ authenticatedUser, cartPage }) => {
        await cartPage.navigate();

        const itemCount = await cartPage.getCartItemCount();

        expect(itemCount).toBe(0);
    });

});