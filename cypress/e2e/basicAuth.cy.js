// Basic Auth tests

describe('Basic Auth Test', () => {
  it('logs in successfully', () => {
    cy.visit('https://the-internet.herokuapp.com/basic_auth', {
      auth: {
        username: 'admin',
        password: 'admin'
      }
    })
    cy.contains('Congratulations').should('be.visible')
    cy.go('back')
  })
})
