import { mock, type MockProxy } from 'vitest-mock-extended'

import { type BCryptInteface, BCryptAdapter } from '#src/features/auth/infra/adapters/bcrypt-adapter'

describe('BCryptAdapter', () => {
  let plainPassword: string
  let hashedPassword: string
  let bcryptMock: MockProxy<BCryptInteface>
  let sut: BCryptAdapter

  beforeAll(() => {
    plainPassword = 'plain_password'
    hashedPassword = 'hashed_password'

    bcryptMock = mock<BCryptInteface>()
    bcryptMock.compare.mockResolvedValue(true)
    sut = new BCryptAdapter(bcryptMock)
  })

  it('should return true when given a valid plain password and a matching hashed password', async () => {
    const result = await sut.compare(plainPassword, hashedPassword)

    expect(result).toBe(true)
  })

  it('should return false when given a valid plain password and a non-matching hashed password', async () => {
    bcryptMock.compare.mockResolvedValueOnce(false)
    const result = await sut.compare(plainPassword, 'invalid_hashed_password')

    expect(result).toBe(false)
  })

  it('should call the underlying BCrypt library compare function with the correct plain password', async () => {
    await sut.compare(plainPassword, hashedPassword)
    expect(bcryptMock.compare).toHaveBeenCalledWith(plainPassword, expect.any(String))
  })

  it('should call the underlying BCrypt library compare function with the correct hashed password', async () => {
    await sut.compare(plainPassword, hashedPassword)
    expect(bcryptMock.compare).toHaveBeenCalledWith(expect.any(String), hashedPassword)
  })

  it('should return false when given an empty plain password and BCrypt returns false', async () => {
    bcryptMock.compare.mockResolvedValueOnce(false)
    const result = await sut.compare('', hashedPassword)
    expect(result).toBe(false)
  })

  it('should return false when given an empty hashed password and BCrypt returns false', async () => {
    bcryptMock.compare.mockResolvedValueOnce(false)
    const result = await sut.compare(plainPassword, '')
    expect(result).toBe(false)
  })

  it('should return false when given a malformed hashed password and BCrypt returns false', async () => {
    bcryptMock.compare.mockResolvedValueOnce(false)
    const result = await sut.compare(plainPassword, 'malfomed_hash_password')
    expect(result).toBe(false)
  })

  it('should reject with an error if the BCrypt library throws during compare', async () => {
    const error = new Error('any_bcrypt_error')
    bcryptMock.compare.mockThrowOnce(error)

    const promisse = sut.compare(plainPassword, hashedPassword)
    await expect(promisse).rejects.toThrow(error)
  })
})
