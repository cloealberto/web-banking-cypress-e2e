Cypress.Commands.add('loginComCredenciaisValidas', () => {
    cy.fixture('credentials').then(credentials => {
        cy.get('#username').click().type(credentials.validas.usuario)
        cy.get('#senha').click().type(credentials.validas.senha)
    })

    cy.contains('button', 'Entrar').click()
})

Cypress.Commands.add('loginComCredenciaisInvalidas', () => {
    cy.fixture('credentials').then(credentials => {
        cy.get('#username').click().type(credentials.invalidas.usuario)
        cy.get('#senha').click().type(credentials.invalidas.senha)
    })
    cy.contains('button', 'Entrar').click()
})