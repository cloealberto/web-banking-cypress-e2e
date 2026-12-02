describe('Transferências', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.fixture('credentials').then(credentials => {
            cy.get('#username').click().type(credentials.validas.usuario)
            cy.get('#senha').click().type(credentials.validas.senha)
        })
        cy.contains('button', 'Entrar').click()
    })


    it('Deve transferir quando inseridos dados e valores válidos', () => {
        cy.get('label[for="conta-origem"]').parent().as('campo-conta-origem')
        cy.get('@campo-conta-origem').click()
        cy.get('@campo-conta-origem').contains('João da Silva com saldo').click()

        cy.get('label[for="conta-destino"]').parent().as('campo-conta-destino')
        cy.get('@campo-conta-destino').click()
        cy.get('@campo-conta-destino').contains('Maria Oliveira com saldo').click()

        cy.get('#valor').click().type('11')

        cy.contains('button', 'Transferir').click()

        cy.get('.toast').should('have.text', 'Transferência realizada!')

    })
})