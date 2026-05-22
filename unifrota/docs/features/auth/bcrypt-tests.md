# `BCryptAdapter` - Roteiro de Testes

## Contrato: `PasswordComparer` — método `compare`

O contrato esperado é que `compare` receba `plainPassword` e `hashedPassword`, retornando uma `Promise<boolean>`. O estilo segue o roteiro de referência do `JwtAdapter`, que organiza os testes por contrato, conformidade estrutural e observações arquiteturais.

**1. `should return true when given a valid plain password and a matching hashed password`**
Verifica que o método `compare` retorna `true` quando a senha em texto puro corresponde ao hash informado.

**2. `should return false when given a valid plain password and a non-matching hashed password`**
Verifica que o método `compare` retorna `false` quando a senha em texto puro não corresponde ao hash informado.

**3. `should call the underlying BCrypt library compare function with the correct plain password`**
Verifica que a biblioteca `BCrypt` é invocada com o `plainPassword` exatamente como recebido, sem mutações, normalizações ou transformações indevidas.

**4. `should call the underlying BCrypt library compare function with the correct hashed password`**
Verifica que a biblioteca `BCrypt` é invocada com o `hashedPassword` exatamente como recebido, garantindo que o adaptador não substitui o hash por valor hardcoded ou arbitrário.

**5. `should return false when given an empty plain password and BCrypt returns false`**
Verifica o comportamento de fronteira para `plainPassword` vazio, garantindo que o adaptador apenas respeita o resultado da biblioteca e não aplica regras de domínio indevidas na camada de infraestrutura.

**6. `should return false when given an empty hashed password and BCrypt returns false`**
Verifica o comportamento de fronteira para `hashedPassword` vazio, assegurando que o adaptador não lança exceções próprias quando a biblioteca responde com comparação inválida.

**7. `should return false when given a malformed hashed password and BCrypt returns false`**
Verifica que um hash malformado resulta em `false` quando a biblioteca assim responde, sem conversões indevidas para exceções de domínio.

**8. `should reject with an error if the BCrypt library throws during compare`**
Verifica que, em caso de falha inesperada da biblioteca `BCrypt`, a `Promise` é rejeitada com erro apropriado — sem silenciar a exceção nem retornar `false` artificialmente.
