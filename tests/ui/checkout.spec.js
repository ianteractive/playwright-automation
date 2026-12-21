import { test, expect } from '../../fixtures/test-fixtures.js';
import { products } from '../../data/products.js';
import { users } from '../../data/users.js';
import { checkoutData } from '../../data/checkout.js';

test.describe('Checkout Test Suite', () => {
    test.beforeEach(async ({ loginPage, productsPage, cartPage, checkoutPage }) => {
        await loginPage.navigate();
        await loginPage.login(users.standard.username, users.standard.password);

        await productsPage.addProductToCart(products.backpack);
        await cartPage.navigate();

        await checkoutPage.startCheckout();
        
    });

    test('display checkout information page', async ({ checkoutPage, page }) => {
        expect(page).toHaveURL(/checkout-step-one.html/);

        await expect(checkoutPage.firstNameInput).toBeVisible();
        await expect(checkoutPage.lastNameInput).toBeVisible();
        await expect(checkoutPage.postalCodeInput).toBeVisible();
    });

    test('submit valid customer information', async ({ checkoutPage, page }) => {
        await checkoutPage.fillCustomerInformation (
            checkoutData.validCustomer.firstName,
            checkoutData.validCustomer.lastName,
            checkoutData.validCustomer.postalCode
        );
        await checkoutPage.continueCheckout();
        expect(page).toHaveURL(/checkout-step-two.html/);
    });

    test('validate required first name', async ({ checkoutPage }) => {
        await checkoutPage.fillCustomerInformation (
            checkoutData.emptyCustomer.firstName,
            checkoutData.validCustomer.lastName,
            checkoutData.validCustomer.postalCode
        );
        await checkoutPage.continueCheckout();
        expect(checkoutPage.errorMessage)
            .toContainText('Error: First Name is required');
    });

    test('validate required last name', async ({ checkoutPage }) => {
        await checkoutPage.fillCustomerInformation (
            checkoutData.validCustomer.firstName,
            checkoutData.emptyCustomer.lastName,
            checkoutData.validCustomer.postalCode
        );
        await checkoutPage.continueCheckout();
        expect(checkoutPage.errorMessage)
            .toContainText('Error: Last Name is required');
    });

    test('validate required postal code', async ({ checkoutPage }) => {
        await checkoutPage.fillCustomerInformation (
            checkoutData.validCustomer.firstName,
            checkoutData.validCustomer.lastName,
            checkoutData.emptyCustomer.postalCode
        );
        await checkoutPage.continueCheckout();
        expect(checkoutPage.errorMessage)
            .toContainText('Error: Postal Code is required');
    });

    test('verify checkout overview', async ({ checkoutPage, page }) => {
        await checkoutPage.fillCustomerInformation (
            checkoutData.validCustomer.firstName,
            checkoutData.validCustomer.lastName,
            checkoutData.validCustomer.postalCode
        );
        await checkoutPage.continueCheckout();
        await expect(page).toHaveURL(/checkout-step-two.html/);

        const subTotal = await checkoutPage.getItemSubTotal();
        const tax = await checkoutPage.getTax();
        const total = await checkoutPage.getTotal();

        expect(subTotal).toBe(29.99);
        expect(tax).toBeGreaterThan(0);
        expect(total).toBeGreaterThan(0);
    });

    test('verify complete order', async ({ checkoutPage, page }) => {
        await checkoutPage.fillCustomerInformation (
            checkoutData.validCustomer.firstName,
            checkoutData.validCustomer.lastName,
            checkoutData.validCustomer.postalCode
        );
        await checkoutPage.continueCheckout();
        await expect(page).toHaveURL(/checkout-step-two.html/);

        await checkoutPage.finishCheckout();
        await expect(page).toHaveURL(/checkout-complete.html/);
        await expect(checkoutPage.confirmationMessage)
                .toHaveText('Thank you for your order!');;
    });


});