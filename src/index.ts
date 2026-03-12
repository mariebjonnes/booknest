import express from 'express'
import dotenv from 'dotenv'
import pool from './db.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

pool.getConnection()
    .then(() => console.log('MySQL connected!'))
    .catch((err) => console.log('MySQL error:', err))

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
