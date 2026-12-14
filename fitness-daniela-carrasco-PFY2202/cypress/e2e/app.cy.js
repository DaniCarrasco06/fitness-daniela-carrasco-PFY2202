const agregar = () => {
  cy.visit('/');
  cy.contains('a', 'Trote por intervalos').click();
  cy.contains('button', 'Agregar a mi plan').click();
  cy.contains('nav a', 'Mi plan').click();
};

describe('FitPlan', () => {
  it('filtra por categoría', () => {
    cy.visit('/');
    cy.get('select').select('Fuerza');
    cy.contains('Fuerza de cuerpo completo');
    cy.contains('Trote por intervalos').should('not.exist');
  });

  it('muestra el detalle de un entrenamiento', () => {
    cy.visit('/');
    cy.contains('a', 'Fuerza de cuerpo completo').click();
    cy.contains('Sentadillas');
    cy.contains('380 kcal');
  });

  it('registra y completa un entrenamiento', () => {
    agregar();
    cy.get('input[type="checkbox"]').check();
    cy.contains('1 de 1');
  });

  it('quita un entrenamiento del plan', () => {
    agregar();
    cy.contains('button', 'Quitar').click();
    cy.contains('Tu plan está vacío.');
  });
});
