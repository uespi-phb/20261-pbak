import z from 'zod'

import type { SignInInput, SignInOutput, SignInUseCaseInterface } from '#src/features/auth/app/usecases/signin-usecase'
import type { Controller, Request, Response } from '#src/shared/contracts/controller'

export type ResquestBody = Partial<SignInInput>
export type ResponseBody = Partial<SignInOutput>

export class SignInController implements Controller<ResquestBody, ResponseBody> {
  constructor(private readonly signInUseCase: SignInUseCaseInterface) {}

  async handle(request: Request<ResquestBody>): Promise<Response<ResponseBody>> {
    const { body } = request
    const schema = z
      .object({
        email: z.string(),
        password: z.string(),
      })
      .strict()

    const { success } = schema.safeParse(body)
    if (!success) return { statusCode: 400 }
    if (!body) return { statusCode: 400 }

    const input: SignInInput = {
      email: body.email ?? '',
      password: body.password ?? '',
    }

    await this.signInUseCase.execute(input)

    return { statusCode: 200 }
  }
}
