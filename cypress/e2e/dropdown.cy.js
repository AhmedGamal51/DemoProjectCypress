import HomePage from '../support/pages/HomePage'
import DropdownPage from '../support/pages/DropdownPage'

// Dropdown Menu tests
describe('Dropdown Menu', () => {
  it('should select dropdown option', () => {
    HomePage.visit()
    HomePage.clickDropdown()
    DropdownPage.selectOption('Option 1')
    cy.wait(3000)
    cy.go('back')
  })
})
