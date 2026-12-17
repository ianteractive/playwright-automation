import { test, expect } from '../../fixtures/test-fixtures.js';
import { products } from '../../data/products.js';
import { users } from '../../data/users.js';

test.describe('Shopping Test Suite', () => {
   test.beforeEach(async ({ loginPage, productsPage }) => {
           await loginPage.navigate();
           await loginPage.login(users.standard.username, users.standard.password);

           await productsPage.addProductToCart(products.backpack);
       });
    
    test('should navigate to the shopping cart', async ({ cartPage, page }) => {
        await cartPage.navigate();

        expect(page).toHaveURL(/cart.html/);

    });

    test('should display the selected product', async ({ cartPage }) => {
        await cartPage.navigate();

        const productNames = await cartPage.getProductNames();
        
        expect(productNames).toContain(products.backpack);
    });

    test('should display one cart item', async ({ cartPage }) => {
        await cartPage.navigate();

        const itemCount = cartPage.getCartItemCount();

        expect(itemCount).toBe(6);
    });

});