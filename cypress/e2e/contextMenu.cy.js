// Context Menu tests
import HomePage from '../support/pages/HomePage'
import ContextMenuPage from '../support/pages/ContextMenuPage'

describe('Context Menu', () => {
  it('should show context menu alert', () => {
    HomePage.visit()
    HomePage.clickContextMenu()
    ContextMenuPage.rightClickHotSpot()
    cy.wait(3000)
    cy.on('window:alert', (text) => {
      expect(text).to.equal('You selected a context menu')
    })
    cy.wait(3000)
    cy.go('back')
  })
})
