// I denna fil så skapar vi en middleware som kommer att användas för att verifiera vår JWT token och se till att användaren är autentiserad innan den kan få tillgång till vissa routes. Denna middleware kommer att extrahera token från cookies, verifiera den och sedan lägga till användarens information i request-objektet så att den kan användas i våra controllers.

// Här importerar jag request, response och nextfunction types från express för att kunna använda dem i min middleware. Jag importerar också verifyToken från min auth.service som kommer att användas för att verifiera JWT token.

import type { Request, Response, NextFunction } from 'express'
import { verifyToken } from '../services/auth.service.js'

// Skapar min middleware för att autentisera JWT token. Så att endast autentiserade användare kan få tillgång till vissa routes.

export const authenticateToken = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({ message: 'Not authenticated' })
    }

    try {
        const decoded = verifyToken(token)
        req.user = decoded
        next()
    } catch (error) {
        res.status(403).json({ message: 'Invalid token' })
    }
}
