class AddRemovePage {
  clickAddButton() {
    cy.get('button').click()
  }
  clickAddedManually() {
    cy.get('.added-manually').click()
  }
}

export default new AddRemovePage();
