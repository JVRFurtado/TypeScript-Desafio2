import { login } from "./login"

describe('login', () => {
  const mockAlert = jest.fn()
  window.alert = mockAlert as unknown as typeof window.alert

  it('Deve exibir um alert com boas vindas', () => {
    login()
    expect(mockAlert).toHaveBeenCalledWith('Boas vindas!')
  })
})