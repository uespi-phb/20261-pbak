import type { PasswordComparer } from '#src/features/auth/app/contracts/password-comparer'

export interface BCryptInteface {
  compare: (plain: string, hashed: string) => Promise<boolean>
}

export class BCryptAdapter implements PasswordComparer {
  constructor(private readonly bcrypt: BCryptInteface) {}

  async compare(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return this.bcrypt.compare(plainPassword, hashedPassword)
  }
}
