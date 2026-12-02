describe('Transferências', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.loginComCredenciaisValidas()
    })


    it('Deve transferir quando inseridos dados e valores válidos', () => {
        cy.fazerTransferencia('João', 'Maria', '11')

        cy.validaMensagemDoToast('Transferência realizada!')

    })

    it('Deve retornar erro em tentativas de transferências > 5.000 sem token', () => {
        cy.fazerTransferencia('Maria', 'João', '5000.01')

        cy.validaMensagemDoToast('Autenticação necessária para transferências acima de R$5.000,00.')

    })
})