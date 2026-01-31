import HomePage from '../support/pages/HomePage'
import AddRemovePage from '../support/pages/AddRemovePage'

// Add/Remove Button tests
describe('Add/Remove Button', () => {
  it('should add and remove element', () => {
    HomePage.visit()
    HomePage.clickAddRemove()
    AddRemovePage.clickAddButton()
    cy.wait(5000)
    AddRemovePage.clickAddedManually()
    cy.wait(5000)
    cy.go('back')
  })
})
