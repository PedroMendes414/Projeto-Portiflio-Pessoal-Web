// cypress/e2e/login.cy.js

describe("Login", () => {

  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit('/');

  });

  it('Login com dados válidos deve permitir entrada no sistema', () => {
    cy.fazerLoginComCredenciaisValidas();
  });

  it('Login com dados inválidos deve apresentar mensagem de erro', () => {
    cy.fazerLoginComCredenciaisInvalidas();
  });

});
