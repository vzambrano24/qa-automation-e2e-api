
class CartPage {

    selectors = {
        title: '[data-test="title"]',
        cartItem: '[data-test="inventory-item"]',
        productName: '[data-test="inventory-item-name"]',
        quantity: '[data-test="item-quantity"]',
        checkoutButton: '[data-test="checkout"]',
        removeButton: 'button[data-test^="remove-"]',
        cartBadge: '[data-test="shopping-cart-badge"]'
    };

    verifyCartPage() {
        cy.location('pathname')
            .should('eq', '/cart.html');

        cy.get(this.selectors.title)
            .should('be.visible')
            .and('have.text', 'Your Cart');
    }

    verifyProducts(products) {

        cy.get(this.selectors.cartItem)
            .should('have.length', products.length);

        products.forEach(product => {

            cy.contains(
                this.selectors.productName,
                product.name
            ).should('be.visible');

        });

        cy.get(this.selectors.quantity)
            .should('have.length', products.length)
            .each($quantity => {
                cy.wrap($quantity)
                    .should('have.text', '1');
            });
    }

    clickCheckout() {
        cy.get(this.selectors.checkoutButton)
            .should('be.visible')
            .and('be.enabled')
            .click();
    }
    removeProduct(productName) {

    cy.contains(this.selectors.productName, productName)
        .closest(this.selectors.cartItem)
        .find(this.selectors.removeButton)
        .should('be.visible')
        .click();
}

    verifyProductRemoved(productName) {

    cy.contains(this.selectors.productName, productName)
        .should('not.exist');
}

    verifyCartCount(expectedCount) {

    cy.get(this.selectors.cartBadge)
        .should('have.text', String(expectedCount));
}
}

export default new CartPage();
