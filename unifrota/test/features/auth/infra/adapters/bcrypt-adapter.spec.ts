import { mock, type MockProxy } from 'vitest-mock-extended'

import type { BCrypt } from '#src/features/auth/infra/adapters/bcrypt-adapter'
import { BcryptAdapter } from '#src/features/auth/infra/adapters/bcrypt-adapter'

describe('BcryptAdapter', () => {
  let plainPassword: string
  let cryptPassword: string
  let crypto: MockProxy<BCrypt>
  let sut: BcryptAdapter

  beforeAll(() => {
    plainPassword = 'plain_password'
    cryptPassword = 'crypt_password'

    crypto = mock<BCrypt>()
    crypto.compare.mockResolvedValue(true)
    sut = new BcryptAdapter(crypto)
  })

  it('should return true when given a valid plain password and a matching hashed password', async () => {
    const result = await sut.compare(plainPassword, cryptPassword)

    expect(result).toBe(true)
  })

  it('should return false when given a valid plain password and a non-matching hashed password', async () => {})
})
