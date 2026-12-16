class ProductsPage {
    constructor(page) {
        this.page = page;

        //Locators
        this.inventoryList = page.locator('.inventory_list');
        this.productItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    }

    async getProductCount() {
        return await this.productItems.count();
    }

    async getProductNames() {
        return await this.productNames.allTextContents();
    }

    async getProductPrices() {
        const prices = await this.productPrices.allTextContents();
        return prices.map(price => Number(price.replace('$', '')));
    }
}

export default ProductsPage;