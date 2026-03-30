import express from 'express'
import dotenv from 'dotenv'
import pool from './db.js'
import bookRoutes from './routes/books.js'
import favoriteRoutes from './routes/favorites.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

//Book routes
app.use('/book', bookRoutes)

//Favorite routes
app.use('/favorites', favoriteRoutes)

pool.getConnection()
    .then(() => console.log('MySQL connected!'))
    .catch((err) => console.log('MySQL error:', err))

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
