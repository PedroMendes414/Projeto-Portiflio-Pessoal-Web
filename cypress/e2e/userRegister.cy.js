describe('Registrar Usuário', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve cadastrar usuário com sucesso', () => {
    cy.registrarUsuario().then((dados) => {
      cy.log(`Usuário criado: ${dados.username}`);
      cy.log(`Senha criada: ${dados.senha}`);
    });
  });
});
