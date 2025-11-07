Cypress.Commands.add('fazerLoginComCredenciaisValidas', () => {
  // cria um usuário novo
  cy.registrarUsuario().then(({ username, senha }) => {

    // vai para a tela de login (garantido)
    cy.visit('/login');

    // preenche login
    cy.get(':nth-child(1) > .control > .input')
      .clear().type(username);

    cy.get(':nth-child(2) > .control > .input')
      .clear().type(senha);

    // envia
    cy.get(':nth-child(1) > .button').click();

    // garante que logou
    cy.get('.articles-title', { timeout: 8000 }).should('be.visible');
  });
});

Cypress.Commands.add('fazerLoginComCredenciaisInvalidas', () => {
  cy.fixture('credenciais.json').then((data) => {
    const { usuario, senha } = data.invalido;

    // vai para a tela de login
    cy.visit('/login');

    // preenche login com dados inválidos
    cy.get(':nth-child(1) > .control > .input')
      .clear().type(usuario);

    cy.get(':nth-child(2) > .control > .input')
      .clear().type(senha);

    // envia
    cy.get(':nth-child(1) > .button').click();

    // valida que NÃO logou
    cy.get('.notification.is-danger', { timeout: 6000 })
      .should('contain', 'Credenciais inválidas');
  });
});
