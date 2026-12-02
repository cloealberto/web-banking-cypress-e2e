Cypress.Commands.add('fazerTransferencia', (contaOrigem, contaDestino, valor) => {
    cy.selecionaOpcaoNaComboBox('conta-origem', contaOrigem)
    cy.selecionaOpcaoNaComboBox('conta-destino', contaDestino)
    cy.get('#valor').click().type(valor)
    cy.contains('button', 'Transferir').click()
})