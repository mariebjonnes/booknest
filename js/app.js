import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import connectMongoDB from './db.js'

dotenv.config()

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const startServer = async () => {
    try {
        await connectMongoDB()
        console.log('Connected to MongoDB')

        const PORT = process.env.PORT || 3000
        app.listen(PORT, () => {
            console.log(`Server is running on port http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error('Connection to MongoDB failed:', error.message)
        process.exit(1)
    }
}

startServer()
