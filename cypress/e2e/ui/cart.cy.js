import LoginPage from '../../pages/LoginPage';
import InventoryPage from '../../pages/InventoryPage';
import CartPage from '../../pages/CartPage';

describe('E2E - Gestion del carrito SauceDemo', () => {

    beforeEach(function () {

        cy.fixture('purchaseData').as('testData');

        LoginPage.visit();

    });

    it('E2E-004 - Eliminar un producto del carrito',
        function () {

            const data = this.testData;
            const productToRemove = data.products[0];
            const remainingProducts = data.products.slice(1);

            // Autenticacion
            LoginPage.login(
                data.user.username,
                data.user.password
            );

            InventoryPage.verifyInventoryPage();

            // Agregar productos
            data.products.forEach(product => {
                InventoryPage.addProduct(product.id);
            });

            InventoryPage.verifyCartCount(
                data.products.length
            );

            // Validar carrito inicial
            InventoryPage.openCart();

            CartPage.verifyCartPage();
            CartPage.verifyProducts(data.products);

            cy.screenshot('E2E-004-carrito-inicial');

            // Eliminar producto
            CartPage.removeProduct(productToRemove.name);

            // Validar producto eliminado
            CartPage.verifyProductRemoved(
                productToRemove.name
            );

            // Validar productos restantes
            CartPage.verifyProducts(remainingProducts);

            CartPage.verifyCartCount(
                remainingProducts.length
            );

            cy.screenshot('E2E-004-producto-eliminado');

        });
});