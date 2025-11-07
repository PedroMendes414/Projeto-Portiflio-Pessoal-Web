Cypress.Commands.add('cadastrarArtigo', (titulo, conteudo) => {
  cy.get('a.bulma-btn-primary').click();

  cy.get(':nth-child(1) > .control > .input')
    .clear()
    .type(titulo);

  cy.get('.textarea')
    .clear()
    .type(conteudo);

  cy.get(':nth-child(1) > .button').click();

  cy.get('.articles-title', { timeout: 8000 })
    .should('be.visible');
});

Cypress.Commands.add('removerArtigo', () => {
 cy.get('[style="animation-delay: 0s;"] > .article-footer > .article-actions > .delete-form > .remove-btn').click()
 cy.get('#deleteForm > .button').click()
});

Cypress.Commands.add('filtrarPorArtigo', () => {
    cy.get('.articles-search').type('teste')
    cy.get('.articles-actions > form > .button').click()
})

Cypress.Commands.add('detalhesDoArtigo', ()=> {
    cy.get('[style="animation-delay: 0s;"] > .article-footer > .article-actions > .button').click()
    cy.get('.articles-title').should('contain', 'Detalhes do Artigo');
})

