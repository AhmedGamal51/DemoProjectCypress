class ContextMenuPage {
  rightClickHotSpot() {
    cy.get('#hot-spot').rightclick()
  }
}

export default new ContextMenuPage();
