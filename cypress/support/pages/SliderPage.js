class SliderPage {
  setSlider(value) {
    cy.get('input[type="range"]').invoke('val', value).trigger('change')
  }
  checkSliderValue(value) {
    cy.get('#range').should('contain', value)
  }
}

export default new SliderPage();
