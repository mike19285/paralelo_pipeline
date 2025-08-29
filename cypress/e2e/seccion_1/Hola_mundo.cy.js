/// <reference types ="cypress" />

describe('Bienvenido al curso de Cypress Seccion 1', () => {
  it('Mi Primer Test -> Hola Mundo', () => {
    cy.log("Hola Mundo")
    // cy.visit('https://testingqarvn.com.es/datos-personales/') // No esta funcionando esta pagina de prueba
  })

  it('Segundo Test -> Campo Name', () => {
    cy.visit('https://demoqa.com/text-box')
    cy.get('#userName').type('John Doe')
  })
}) // Cierre de describe