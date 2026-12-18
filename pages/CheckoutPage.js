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



}
export default CheckoutPage;