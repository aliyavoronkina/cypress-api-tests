describe('API тесты для управления пользователями', () => {
  let testUserId = null

  beforeEach(() => {
    testUserId = null
    cy.cleanupTestData()
  })

  afterEach(() => {
    if (testUserId) {
      cy.deleteUser(testUserId)
    }
  })

  it('Создание нового пользователя', () => {
    const userData = {
      name: 'John Doe API Test',
      email: `john.doe.${Date.now()}@example.com`,
      username: `johndoe${Date.now()}`
    }

    cy.createUser(userData).then((response) => {
      expect(response.status).to.equal(201)
      expect(response.body).to.have.property('id')
      expect(response.body).to.have.property('name', userData.name)
      expect(response.body).to.have.property('email', userData.email)

      testUserId = response.body.id
    })
  })

  it('Обновление информации о пользователе', () => {
    // Создаем пользователя для обновления
    const initialUserData = {
      name: 'Original Name',
      email: `original.${Date.now()}@example.com`,
      username: `original${Date.now()}`
    }

    cy.createUser(initialUserData).then((createResponse) => {
      const userId = createResponse.body.id
      testUserId = userId

      const updateData = {
        name: 'Updated Name',
        email: `updated.${Date.now()}@example.com`
      }

      cy.updateUser(userId, updateData).then((updateResponse) => {
        expect(updateResponse.status).to.equal(200)
        expect(updateResponse.body).to.have.property('name', updateData.name)
        expect(updateResponse.body).to.have.property('email', updateData.email)
      })
    })
  })

  it('Удаление пользователя', () => {
    const userData = {
      name: 'User to Delete',
      email: `delete.${Date.now()}@example.com`,
      username: `todelete${Date.now()}`
    }

    cy.createUser(userData).then((createResponse) => {
      const userId = createResponse.body.id

      cy.deleteUser(userId).then((deleteResponse) => {
        expect(deleteResponse.status).to.equal(200)
      })
    })
  })

  it('Попытка создания пользователя с невалидными данными', () => {
    const invalidUserData = {
      name: '',
      email: 'invalid-email',
      username: ''
    }

    cy.createUser(invalidUserData).then((response) => {
      expect(response.status).to.equal(201) // JSONPlaceholder принимает любые данные
    })
  })

  it('Попытка обновления несуществующего пользователя', () => {
    const nonExistentUserId = 999999

    cy.updateUser(nonExistentUserId, { name: 'Updated' }).then((response) => {
      expect(response.status).to.equal(500) // JSONPlaceholder возвращает 500
    })
  })
})