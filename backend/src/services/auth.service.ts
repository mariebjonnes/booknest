// Mina services för autentisering och användarhantering. Inkluderar funktioner för registrering, inloggning, och tokenhantering. Här skriver vi in alla SELECT, INSERT, UPDATE, DELETE queries osv.... Som behövs för att hantera användare och autentisering i vår MySQL databas. Använder bcrypt för att hasha lösenord och JWT för att skapa och verifiera JWT tokens.

// Importerar ResultSetHeader från mysql2 för att kunna använda det i databasfrågor. För att Typescript ska kunna type:a svaret så att jag får korrekt typ på tex insertId från min databas.

// User importerar jag för att kunna type:a svaret från mina databasfrågor så att jag även här får rätt typ på tex user_id, username. Så kan jag skydda mig lite från buggar tex (tack Typescript hehe).

import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import pool from '../config/database.js'
import type { User } from '../types/user.types.js'
import type { ResultSetHeader } from 'mysql2'

// registrering av användare

export const registerUser = async (
    username: string,
    email: string,
    password: string
) => {
    try {
        const [rows] = await pool.execute(
            'SELECT * FROM users WHERE username = ? OR email = ?',
            [username, email]
        )

        const existingUser = (rows as User[])[0]
        if (existingUser) {
            if (existingUser.username === username) {
                throw new Error('Username already exists')
            }
            throw new Error('Email already exists')
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const [result] = await pool.execute<ResultSetHeader>(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        )
        return { userId: result.insertId, username }
    } catch (error) {
        console.error('Error in registerUser:', error)
        throw error
    }
}

// inloggning av användare

export const loginUser = async (username: string, password: string) => {
    try {
        const [rows] = await pool.execute(
            'SELECT * FROM users WHERE username = ?',
            [username]
        )
        const user = (rows as User[])[0]

        if (!user) {
            throw new Error('Invalid username or password')
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            throw new Error('Invalid username or password')
        }
        if (!process.env.JWT_SECRET) {
            throw new Error('JWT secret is not defined')
        }

        const token = jwt.sign(
            {
                userId: user.user_id,
                username: user.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        )
        return { token, userId: user.user_id }
    } catch (error) {
        console.error('Error in loginUser:', error)
        throw error
    }
}

// verifiera token

export const verifyToken = (token: string) => {
    if (!process.env.JWT_SECRET) {
        throw new Error('JWT secret is not defined')
    }
    try {
        return jwt.verify(token, process.env.JWT_SECRET)
    } catch (error) {
        throw new Error('Invalid token')
    }
}
