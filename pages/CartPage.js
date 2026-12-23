class CartPage {
    constructor(page){
        this.page = page;

        //Locators
        this.cartItems = page.locator('.cart_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('[data-test="inventory-item-price"]');
        this.quantity = page.locator('.cart_quantity');
        this.removeButton = page.locator('[data-test="remove"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
        
    }

    async navigate() {
        await this.page.locator('.shopping_cart_link').click();
    }

    async getCartItemCount() {
        return await this.cartItems.count();
    }
    
    async getProductNames() {
        return await this.productNames.allTextContents();
    }

    async getProductQuantity() {
        return Number(await this.quantity.textContent());
    }

    async getProductPrice() {
        const price = await this.productPrices.textContent();
        return Number(price.replace('$', ''));
    }



}
export default CartPage;