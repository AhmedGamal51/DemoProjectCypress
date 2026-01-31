class DropdownPage {
  selectOption(option) {
    cy.get('#dropdown').select(option)
  }
}

export default new DropdownPage();
