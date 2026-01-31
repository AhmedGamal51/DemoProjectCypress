import HomePage from '../support/pages/HomePage'
import SliderPage from '../support/pages/SliderPage'

// Horizontal Slider tests
describe('Horizontal Slider', () => {
  it('should set slider value', () => {
    HomePage.visit()
    HomePage.clickSlider()
    SliderPage.setSlider(2.5)
    cy.wait(3000)
    SliderPage.checkSliderValue('2.5')
  })
})
