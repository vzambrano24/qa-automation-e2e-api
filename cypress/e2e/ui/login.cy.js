import LoginPage from '../../pages/LoginPage';

describe('E2E - Validaciones de autenticacion SauceDemo', () => {

    beforeEach(function () {

        cy.fixture('loginData').as('loginData');

        LoginPage.visit();

    });

    it('E2E-002 - Autenticacion con credenciales incorrectas',
        function () {

            const data = this.loginData.invalidCredentials;

            LoginPage.login(
                data.username,
                data.password
            );

            LoginPage.verifyErrorMessage(data.expectedError);

            LoginPage.verifyLoginPage();

            cy.screenshot('E2E-002-credenciales-invalidas');

        });

    it('E2E-003 - Autenticacion con usuario bloqueado',
        function () {

            const data = this.loginData.lockedUser;

            LoginPage.login(
                data.username,
                data.password
            );

            LoginPage.verifyErrorMessage(data.expectedError);

            LoginPage.verifyLoginPage();

            cy.screenshot('E2E-003-usuario-bloqueado');

        });
});