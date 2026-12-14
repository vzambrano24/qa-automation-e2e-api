class LoginPage {

    selectors = {
        username: '[data-test="username"]',
        password: '[data-test="password"]',
        loginButton: '[data-test="login-button"]',
        errorMessage: '[data-test="error"]'
    };

    visit() {
        cy.visit('/');
    }

    enterUsername(username) {
        cy.get(this.selectors.username)
            .should('be.visible')
            .clear()
            .type(username);
    }

    enterPassword(password) {
        cy.get(this.selectors.password)
            .should('be.visible')
            .clear()
            .type(password, { log: false });
    }

    clickLogin() {
        cy.get(this.selectors.loginButton)
            .should('be.enabled')
            .click();
    }

    login(username, password) {
        this.enterUsername(username);
        this.enterPassword(password);
        this.clickLogin();
    }

    verifyErrorMessage(expectedMessage) {
        cy.get(this.selectors.errorMessage)
            .should('be.visible')
            .and('contain.text', expectedMessage);
    }

    verifyLoginPage() {
        cy.location('pathname').should('eq', '/');

        cy.get(this.selectors.loginButton)
            .should('be.visible');
    }
}

export default new LoginPage();