import LoginPage from '../../pages/LoginPage';
import InventoryPage from '../../pages/InventoryPage';
import CartPage from '../../pages/CartPage';
import CheckoutPage from '../../pages/CheckoutPage';

import checkoutData from '../../fixtures/checkoutData.json';

describe('E2E - Validaciones de checkout SauceDemo', () => {

    beforeEach(function () {

        cy.fixture('purchaseData').as('testData');

        LoginPage.visit();

        cy.get('@testData').then(data => {

            LoginPage.login(
                data.user.username,
                data.user.password
            );

            InventoryPage.verifyInventoryPage();

            data.products.forEach(product => {
                InventoryPage.addProduct(product.id);
            });

            InventoryPage.verifyCartCount(
                data.products.length
            );

            InventoryPage.openCart();

            CartPage.verifyCartPage();
            CartPage.verifyProducts(data.products);

            CartPage.clickCheckout();

            CheckoutPage.verifyCheckoutPage();

        });

    });

    // Pruebas parametrizadas de campos obligatorios

    checkoutData.requiredFields.forEach(testCase => {

        it(testCase.id + ' - Validar campo obligatorio ' + testCase.field,
            function () {

                const customer = {
                    ...this.testData.customer,
                    [testCase.field]: ''
                };

                CheckoutPage.fillCustomerInformation(customer);

                CheckoutPage.clickContinue();

                CheckoutPage.verifyErrorMessage(
                    testCase.expectedError
                );

                CheckoutPage.verifyCheckoutPage();

                cy.screenshot(
                    testCase.id + '-' + testCase.field + '-obligatorio'
                );

            });

    });

    // Cancelacion del proceso de compra

    it('E2E-006 - Cancelar proceso de compra',
        function () {

            CheckoutPage.cancelCheckout();

            CartPage.verifyCartPage();

            CartPage.verifyProducts(
                this.testData.products
            );

            CartPage.verifyCartCount(
                this.testData.products.length
            );

            cy.screenshot('E2E-006-compra-cancelada');

        });

});