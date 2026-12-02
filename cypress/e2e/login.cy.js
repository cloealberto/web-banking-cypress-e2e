describe('Login', () => {
  beforeEach(() => {

    cy.visit('/')
    cy.screenshot('apos-visitar-pagina')

  })

  it('Login com dados válidos deve permitir o acesso ao dashboard', () => {

    cy.loginComCredenciaisValidas()

    cy.contains('h4', 'Realizar Transferência').should('be.visible')

  })

  it('Login com dados inválidos deve mostrar mensagem de erro', () => {

    cy.loginComCredenciaisInvalidas()

    cy.validaMensagemDoToast('Erro no login. Tente novamente.')

  })
})