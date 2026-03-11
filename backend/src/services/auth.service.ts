// services för autentisering och användarhantering i BookNest-appen. Inkluderar funktioner för registrering, inloggning, och tokenhantering. Här skriver vi in alla SELECT, INSERT, UPDATE, DELETE queries osv....

import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import pool from '../config/database.js'
import type { User } from '../types/user.types.js'

// registrering av användare

export const registerUser = async (
    username: string,
    email: string,
    password: string
) => {
    try {
        const [rows] = await pool.execute(
            'SELECT * FROM users WHERE username = ?',
            [username]
        )

        if ((rows as User[]).length > 0) {
            throw new Error('Username already exists')
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const [result]: any = await pool.execute(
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
        return token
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
