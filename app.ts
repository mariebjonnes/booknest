import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import connectMongoDB from './db.js'
import Review from './src/models/review.js'
import authRoutes from './backend/src/routes/auth.routes.js'
import cookieParser from 'cookie-parser'
import { verifyToken } from './backend/src/services/auth.service.js'
import bookRoutes from './src/routes/books.js'
import authorRoutes from './src/routes/authors.js'
import genreRoutes from './src/routes/genres.js'
import favoriteRoutes from './src/routes/favorites.js'
import pool from './src/db.js'

dotenv.config()

const projectFolder = path.dirname(fileURLToPath(import.meta.url))
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.use(express.static(path.join(projectFolder, 'frontend'), { index: false }))

app.use(authRoutes)

app.use('/api/books', bookRoutes)
app.use('/api/authors', authorRoutes)
app.use('/api/genres', genreRoutes)
app.use('/api/favorites', favoriteRoutes)

/* MongoDB — Reviews */
app.get('/books/:id/reviews', async (req, res) => {
    try {
        const reviews = await Review.find({ bookId: req.params.id })
        res.status(200).json(reviews)
    } catch (error: any) {
        res.status(500).json({ error: error.message })
    }
})

app.post('/books/:id/review', async (req, res) => {
    try {
        const review = new Review(req.body)
        await review.save()
        res.status(201).json(review)
    } catch (error: any) {
        res.status(400).json({ error: error.message })
    }
})

app.put('/books/:id/review/:reviewId', async (req, res) => {
    try {
        const { rating, reviewText } = req.body
        const updated = await Review.findOneAndUpdate(
            { reviewId: req.params.reviewId },
            { rating, reviewText },
            { new: true }
        )
        if (!updated) {
            return res.status(404).json({ error: 'Review not found' })
        }
        res.json(updated)
    } catch (error: any) {
        res.status(500).json({ error: error.message })
    }
})

app.delete('/books/:id/review/:reviewId', async (req, res) => {
    try {
        const deletedReview = await Review.findOneAndDelete({
            reviewId: req.params.reviewId
        })
        if (!deletedReview) {
            return res.status(404).json({ error: 'Review not found' })
        }
        res.json({ message: 'Review deleted' })
    } catch (error: any) {
        res.status(500).json({ error: error.message })
    }
})

/* HTML-sidor */
app.get('/', (req, res) =>
    res.sendFile(path.join(projectFolder, 'html', 'index.html'))
)
app.get('/home', (req, res) =>
    res.sendFile(path.join(projectFolder, 'html', 'index.html'))
)
app.get('/loggedin', (req, res) =>
    res.sendFile(path.join(projectFolder, 'html', 'loggedin.html'))
)
app.get('/review/:id', (req, res) =>
    res.sendFile(path.join(projectFolder, 'html', 'review.html'))
)
app.get('/favorites', (req, res) =>
    res.sendFile(path.join(projectFolder, 'html', 'favorites.html'))
)
app.get('/contact', (req, res) =>
    res.sendFile(
        path.join(projectFolder, 'frontend', 'src', 'html', 'contact.html')
    )
)
app.get('/about', (req, res) =>
    res.sendFile(
        path.join(projectFolder, 'frontend', 'src', 'html', 'aboutus.html')
    )
)
app.get('/welcome', (req, res) =>
    res.sendFile(path.join(projectFolder, 'frontend', 'welcome.html'))
)

app.get('/profile', (req, res) => {
    const token = req.cookies?.token as string | undefined

    if (token) {
        try {
            verifyToken(token)
            return res.sendFile(
                path.join(
                    projectFolder,
                    'frontend',
                    'src',
                    'html',
                    'profile.html'
                )
            )
        } catch {}
    }
    return res.redirect('/')
})

app.use(express.static(projectFolder))

const startServer = async (): Promise<void> => {
    try {
        try {
            await connectMongoDB()
            console.log('Server is now connected to MongoDB')
        } catch (mongoError: any) {
            console.error(
                'MongoDB connection failed (continuing):',
                mongoError?.message
            )
        }

        try {
            const conn = await pool.getConnection()
            console.log('Server is now connected to MySQL')
            conn.release()
        } catch (mysqlError: any) {
            console.error(
                'MySQL connection failed (continuing):',
                mysqlError?.message
            )
        }

        const PORT = process.env.PORT || 3000

        app.listen(PORT, () => {
            console.log(
                `Server is up and running on port http://localhost:${PORT}`
            )
        })
    } catch (error: any) {
        console.error('Server failed to start:', error.message)
    }
}

startServer()
