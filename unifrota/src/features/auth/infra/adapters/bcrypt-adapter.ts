import type { PasswordComparer } from '#src/features/auth/app/contracts/password-comparer'

export interface BCrypt {
  compare: (plain: string, hashed: string) => Promise<boolean>
}

export class BcryptAdapter implements PasswordComparer {
  constructor(private readonly bcrypt: BCrypt) {}

  async compare(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return this.bcrypt.compare(plainPassword, hashedPassword)
  }
}
