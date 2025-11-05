/// <reference types="Cypress" />

describe('Cypress Selectors Test Suite', () => {

    it('Cypress Selectors Samples', () => {

        cy.visit('https://demo.evershop.io/')
        cy.get('a[class="search-icon"]').click()
        cy.get('input[placeholder="Search"]').type('Nike{enter}')

        cy.get('a[class="search-icon"]').click()
        // (a) Attribute
        cy.get('input[placeholder="Search"]').invoke('val')
            .then((text) => {
                cy.log('Text from Search bar: ' + text)
            })

    })

    it('Cypress Selectors Samples 2', () => {

        cy.visit('https://www.saucedemo.com/')

        // (b) ID
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

        // (c) Class; first-last-index
        cy.get('button.btn_inventory').first().click()
        cy.get('button.btn_inventory').last().click()
        cy.get('button.btn_inventory').eq(3).click()

    })

    it('Cypress Selectors Samples 3', () => {

        cy.visit('https://the-internet.herokuapp.com/login')
        cy.get('#username').type('tomsmith')
        cy.get('#password').type('SuperSecretPassword!')
        // cy.get('button[type=submit]').click()

        // (d1) starts-with
        // cy.get('button[type^="sub"]').click()

        // (d2) ends-with
        // cy.get('button[type$="mit"]').click()

        // (e) contains - CSS
        cy.get('button[type*="ubmi"]').click()


        cy.get('a[href="/logout"]').click()


    })

})