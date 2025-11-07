describe("Artigos", () => {

  beforeEach(() => {
    cy.visit('/login');
    cy.fazerLoginComCredenciaisValidas();
  });

  it('Deve cadastrar artigo com sucesso', () => {
    cy.cadastrarArtigo('teste artigo', 'teste teste teste');
  });

  it('Deve remover um artigo', ()=> {
    cy.cadastrarArtigo('teste artigo', 'teste teste teste');
    cy.removerArtigo();
  })

  it('Deve filtrar por um artigo', ()=> {
    cy.cadastrarArtigo('teste artigo', 'teste teste teste');
    cy.filtrarPorArtigo()
  })

  it('Deve acessar detalhes do artigo', () => {
    cy.cadastrarArtigo('teste detalhes', 'teste teste teste');
    cy.detalhesDoArtigo()
  })

});
