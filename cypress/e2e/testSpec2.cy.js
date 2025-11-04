/// <reference types="Cypress" />


describe('Cypress Assertions Test Suite', () => {

    it('Cypress assertions test ', () => {

        cy.visit('https://demowebshop.tricentis.com/')
        cy.get('#small-searchterms').type('laptop{enter}')

        cy.get('#Q').should('have.value', 'laptop')
        cy.get(`label[for='Q']`).should('have.text', 'Search keyword:')
        cy.get('[class="block block-newsletter"]').should('contain', 'Newsletter')
        cy.get('[class="search-box-text ui-autocomplete-input"]').should('be.visible')

        cy.get('[class="block block-manufacturer-navigation"]').invoke('html')
            .should('contain', '<strong>Manufacturers</strong>')

        cy.get('#products-orderby').should('be.visible')
            .and('have.attr', 'onchange')

        cy.get('#Q').should('be.visible', 'laptop')
            .invoke('val')
            .and('include', 'laptop')

        cy.get('#Q').invoke('val')
            .and('to.have.length', 6)

    })

    it('Demonstration of Dot First, Last, Index', () => {

        cy.visit('https://www.saucedemo.com/')

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

        cy.get('button.btn_inventory').first().click()
        cy.get('button.btn_inventory').last().click()
        cy.get('button.btn_inventory').eq(3).click()

    })



})