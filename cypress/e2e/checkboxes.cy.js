import HomePage from '../support/pages/HomePage'
import CheckboxesPage from '../support/pages/CheckboxesPage'

// Checkboxes tests
describe('Checkboxes', () => {
  it('should check and uncheck boxes', () => {
    HomePage.visit()
    HomePage.clickCheckboxes()
    CheckboxesPage.uncheckSecond()
    cy.wait(3000)
    CheckboxesPage.checkFirst()
    cy.wait(3000)
    cy.go('back')
  })
})
