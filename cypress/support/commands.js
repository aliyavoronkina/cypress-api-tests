// Кастомные команды для API тестов

Cypress.Commands.add('createUser', (userData = {}) => {
  const defaultUser = {
    name: 'Test User',
    email: `test${Date.now()}@example.com`,
    username: `testuser${Date.now()}`
  }

  const user = { ...defaultUser, ...userData }

  return cy.request({
    method: 'POST',
    url: '/users',
    body: user,
    failOnStatusCode: false
  })
})

Cypress.Commands.add('updateUser', (userId, updateData = {}) => {
  return cy.request({
    method: 'PUT',
    url: `/users/${userId}`,
    body: updateData,
    failOnStatusCode: false
  })
})

Cypress.Commands.add('deleteUser', (userId) => {
  return cy.request({
    method: 'DELETE',
    url: `/users/${userId}`,
    failOnStatusCode: false
  })
})

Cypress.Commands.add('getUser', (userId) => {
  return cy.request({
    method: 'GET',
    url: `/users/${userId}`,
    failOnStatusCode: false
  })
})

Cypress.Commands.add('cleanupTestData', () => {
  cy.log('Очистка тестовых данных (заглушка)')
  return cy.wrap(null)
})