// I denna fil har vi definierat en custom typ för vår Express Request-objekt som inkluderar en "user" egenskap. Detta gör att vi kan använda "req.user" i våra controllers och få tillgång till den autentiserade användarens information utan att TypeScript klagar på att "user" inte finns på Request-objektet.

import type { JwtPayload } from 'jsonwebtoken'

declare global {
    namespace Express {
        export interface Request {
            user?: JwtPayload | string
        }
    }
}
