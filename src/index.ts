import express from 'express'
import dotenv from 'dotenv'
import pool from './db.js'
import bookRoutes from './routes/books.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

//Routes
app.use('/books', bookRoutes)

pool.getConnection()
    .then(() => console.log('MySQL connected!'))
    .catch((err) => console.log('MySQL error:', err))

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
