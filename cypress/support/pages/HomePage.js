class HomePage {
  visit() {
    cy.visit('/')
  }
  clickAddRemove() {
    cy.get('ul > :nth-child(2) > a').should('be.visible').click()
  }
  clickBasicAuth() {
    cy.get(':nth-child(3) > a').should('be.visible').click()
  }
  clickCheckboxes() {
    cy.get(':nth-child(6) > a').should('be.visible').click()
  }
  clickContextMenu() {
    cy.get(':nth-child(7) > a').should('be.visible').click()
  }
  clickDropdown() {
    cy.get(':nth-child(11) > a').should('be.visible').click()
  }
  clickSlider() {
    cy.get(':nth-child(24) > a').should('be.visible').click()
  }
}

export default new HomePage();
