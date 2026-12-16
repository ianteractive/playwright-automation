class ProductsPage {
    constructor(page) {
        this.page = page;

        //Locators
        this.inventoryList = page.locator('.inventory_list');
        this.productItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    }

    //Get product Count on Product Page
    async getProductCount() {
        return await this.productItems.count();
    }

    //Get all product Names on Product Page
    async getProductNames() {
        return await this.productNames.allTextContents();
    }

    //Get all product prices on Product Page
    async getProductPrices() {
        const prices = await this.productPrices.allTextContents();
        return prices.map(price => Number(price.replace('$', '')));
    }

    //Get or find the product card containing the specified product name
    getProductCard(productName) {
        return this.productItems.filter({ hasText: productName });
    }

    //Click the add button of the product specified
    async addProductToCart(productName) {
        await this.getProductCard(productName)
            .getByRole('button', { name: 'Add to cart'})
            .click();
    }


    //Click the remove button of the product specified
    async removeProductToCart(productName) {
        await this.getProductCard(productName)
            .getByRole('Button', { name: 'Remove'})
            .click();
    }

    //Get the cart count
    async getCartCount() {
        if (await this.cartBadge.count() === 0) {
            return 0;
        }

        return Number(await this.cartBadge.textContent());
    }
}

export default ProductsPage;