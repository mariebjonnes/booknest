// Controllers för autentisering och användarhantering i BookNest-appen. Inkluderar funktioner för registrering, inloggning,utloggning och tokenhantering.

// Importerar request och response types från express. Importerar också registerUser och loginUser från mina services för att kunna använda dem i mina funktioner i controllers. Här hanteras logiken med att registrera, logga in användare och hantera JWT token i cookies.

import type { Request, Response } from 'express'
import { registerUser, loginUser } from '../services/auth.service.js'

// Spara JWT i en httpOnly cookie för bättre säkerhet än localstorage.

// registrering av användare

const register = async (req: Request, res: Response) => {
    const { username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' })
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: 'Invalid email address' })
    }
    try {
        const user = await registerUser(username, email, password)
        res.status(201).json({
            message: 'User registered successfully',
            userId: user.userId
        })
    } catch (error) {
        if (
            error instanceof Error &&
            error.message === 'Username already exists'
        ) {
            return res.status(400).json({ message: error.message })
        }
        if (
            error instanceof Error &&
            error.message === 'Email already exists'
        ) {
            return res.status(400).json({ message: error.message })
        }
        res.status(500).json({ message: 'Error registering user' })
    }
}

// inloggning av användare

const login = async (req: Request, res: Response) => {
    const { username, password } = req.body

    if (!username || !password) {
        return res
            .status(400)
            .json({ message: 'Username and password are required' })
    }

    try {
        const { token, userId } = await loginUser(username, password)

        res.cookie('token', token, {
            httpOnly: true, // cookie kan inte nås av JavaScript. Bra säkert.
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 3600000 // 1 timme
        })

        res.json({ message: `Welcome, ${username}!`, userId })
    } catch (error) {
        if (
            error instanceof Error &&
            error.message === 'Invalid username or password'
        ) {
            return res.status(400).json({ message: error.message })
        }
        res.status(500).json({ message: 'Error logging in' })
    }
}

// utloggning av användare (hanterar token på klientsidan)

const logout = (req: Request, res: Response) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
    })
    res.json({ message: 'Logout successful' })
}

export { register, login, logout }
