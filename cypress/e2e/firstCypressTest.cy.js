/// <reference types="Cypress" />

describe('Writing and Executing Cypress Tests', () => {

  it('First Test', () => {
    cy.visit('https://demo.evershop.io/')
    cy.get('a[class="search-icon"]').click()
    cy.get('input[placeholder="Search"]').type('Nike React Infinity{enter}')
  });

});

