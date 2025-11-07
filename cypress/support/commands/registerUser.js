// cypress/support/commands/register.js

function gerarUsername() {
  return 'user_' + Math.random().toString(36).substring(2, 8);
}

function gerarSenha() {
  return Math.random().toString(36).substring(2, 10);
}

Cypress.Commands.add('registrarUsuario', () => {
  const username = gerarUsername();
  const senha = gerarSenha();

  // 1) Acessa a tela de registro SEM IFs
  cy.get(':nth-child(2) > .button').click();
  cy.url().should('include', '/register');

  // 2) Preenche campos
  cy.get(':nth-child(1) > .control > .input')
    .clear()
    .type(username);

  cy.get(':nth-child(2) > .control > .input')
    .clear()
    .type(senha);

  // 3) Seleciona o papel
  cy.get('#roleSelect').select('admin');

  // 4) Envia formulário
  cy.get(':nth-child(1) > .button').click();

  // 5) Confirma redirecionamento
  cy.url().should(url => {
    expect(url).to.match(/\/login|\/articles/);
  });

  // 6) Retorna o usuário gerado
  return cy.wrap({ username, senha });
});
