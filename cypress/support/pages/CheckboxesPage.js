class CheckboxesPage {
  uncheckSecond() {
    cy.get('#checkboxes input[type="checkbox"]').eq(1).uncheck()
  }
  checkFirst() {
    cy.get('#checkboxes input[type="checkbox"]').eq(0).check()
  }
}

export default new CheckboxesPage();
