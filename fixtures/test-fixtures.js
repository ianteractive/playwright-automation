import { test as base } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';
import ProductsPage from '../pages/ProductsPage.js';
import CartPage from '../pages/CartPage.js';
import CheckoutPage from '../pages/CheckoutPage.js';
import { users } from '../data/users.js';
import { products } from '../data/products.js';

export const test = base.extend({
    loginPage: async ({page}, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    productsPage: async ({ page }, use) => {
        const productsPage = new ProductsPage(page);
        await use(productsPage);
    },
    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page);
        await use(cartPage);
    },
    checkoutPage: async ({ page }, use) => {
        const checkoutPage = new CheckoutPage(page);
        await use(checkoutPage);
    },
    authenticatedUser: async ({ loginPage }, use) => {
        // Perform login setup
        await loginPage.navigate();
        await loginPage.login(users.standard.username, users.standard.password);
        
        await use(loginPage);
    },
    productInCart: async ({ authenticatedUser, productsPage }, use) => {
        await productsPage.addProductToCart(products.backpack);

        await use(productsPage);
    },
    checkoutSession: async (
        { productInCart, cartPage, checkoutPage }, use) => 
    {
        await cartPage.navigate();
        await checkoutPage.startCheckout();

        await use(checkoutPage);
    }

});

export { expect } from '@playwright/test';