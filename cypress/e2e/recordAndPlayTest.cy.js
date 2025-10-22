/// <reference types="Cypress" />

describe('Using Cypress Recorder for Tests', () => {
  it('Record Test1', () => {
    cy.visit('https://www.saucedemo.com')
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="continue-shopping"]').click();
    cy.get('#react-burger-menu-btn').click();
    cy.get('[data-test="reset-sidebar-link"]').click();
    cy.get('[data-test="logout-sidebar-link"]').click();

  })

  it('Record Test2', () => {
    cy.visit('https://www.saucedemo.com')
    cy.get('[data-test="username"]').type('locked_out_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
  });

});

