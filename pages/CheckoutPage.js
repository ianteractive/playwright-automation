class CheckoutPage {
    constructor(page) {
        this.page = page;

        //Locators
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.errorMessage = page.locator('[data-test="error"]');
        this.confirmationMessage = page.locator('.complete-header');
        this.itemSubTotalLabel = page.locator('[data-test="subtotal-label"]');
        this.taxLabel = page.locator('[data-test="tax-label"]');
        this.itemTotalLabel = page.locator('[data-test="total-label"]');


    }

    async startCheckout() {
        await this.checkoutButton.click();
    }

    async fillCustomerInformation(firstName, lastName, postal) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postal);
    }

    async continueCheckout() {
        await this.continueButton.click();
    }
    
    async finishCheckout() {
        await this.finishButton.click();
    }

    async errorMessage() {
        return await this.errorMessage.textContent();
    }

    async confirmationMessage() {
        return await this.confirmationMessage.textContent();
    }

    async getItemSubTotal() {
        const subTotal = await this.itemSubTotalLabel.textContent();
        return Number(subTotal.replace('Item total: $', ''));
    }

    async getTax() {
        const tax = await this.taxLabel.textContent();
        return Number(tax.replace('Tax: $', ''));
    }

    async getTotal() {
        const total = await this.itemTotalLabel.textContent();
        return Number(total.replace('Total: $', ''));
    }


}
export default CheckoutPage;