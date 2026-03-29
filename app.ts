import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import connectMongoDB from './db.js'
import Review from './src/models/review.js'
import Favorite from './src/models/favorite.js'
import authRoutes from './backend/src/routes/auth.routes.js'
import cookieParser from 'cookie-parser'
import { verifyToken } from './backend/src/services/auth.service.js'

const projectFolder = path.dirname(fileURLToPath(import.meta.url))

async function fetchBookFromGutendexLight(id: string) {
    const res = await fetch(`https://gutendex.com/books/${id}`)
    const book = await res.json()
    if (book?.detail) return null
    return book
}

dotenv.config()
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.use(express.static(path.join(projectFolder, 'frontend'), { index: false }))

app.use(authRoutes)


// Hämta bokdata från Gutendex (proxy för att undvika CORS + normalisera data)
app.get('/api/books', async (req,res) => {
    try {
        const search = req.query.search ? `?search=${req.query.search}` : ''
        const response = await fetch(`https://gutendex.com/books/${search}`)
        const data = await response.json()
        res.json(data)
    } catch (error: any) {
    res.status(500).json({ error: error.message })
    }
})

app.get('/api/books/:id', async (req, res) => {
    try {
        const book = await fetchBookFromGutendexLight(req.params.id)

        console.log(book, "book from gutendex light")

        if (!book) return res.status(404).json({ error: 'Book not found' })
        res.json(book)

    } catch (error: any) {
        res.status(500).json({ error: error.message })
    }
})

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

//Favorite
//Hämta favoriter till användaren
app.get('/api/favorites/:userId', async (req, res) => {
    try {
        const favorites = await Favorite.find({ userId: req.params.userId })
        res.json(favorites)
    } catch (error: any) {
        res.status(500).json({ error: error.message})
    }
})

//Lägg til favorit bok
app.post('/api/favorites', async (req,res) => {
    try {
        const favorite = new Favorite(req.body)
        await favorite.save()
        res.status(201).json(favorite)
    } catch (error: any) {
        res.status(400).json({ error: error.message})
    }
})

//Radera favorit
app.delete('/api/favorites/:userId/:bookId', async (req,res) => {
    try {
        const deleted = await Favorite.findOneAndDelete({
            userId: req.params.userId,
            bookId: req.params.bookId
        })
        if (!deleted) return res.status(404).json({ error: 'Favorite not found'})
            res.json({ message: 'Favorite removed'})
    } catch (error: any) {
        res.status(500).json({ error: error.message})
    }
})



//Vilken HTML sida som ska visas beroende på vilken route man besöker
app.get('/', (req, res) => res.sendFile(path.join(projectFolder, 'html', 'index.html')))
app.get('/home', (req, res) =>
    res.sendFile(path.join(projectFolder, 'html', 'index.html'))
)
app.get('/loggedin', (req, res) => res.sendFile(path.join(projectFolder, 'html', 'loggedin.html')))
app.get('/review/:id', (req, res) => res.sendFile(path.join(projectFolder, 'html', 'review.html')))
app.get('/favorites', (req,res) => res.sendFile(path.join(projectFolder, 'html', 'favorites.html')))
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
app.get('/welcome', (req, res) => res.sendFile(path.join(projectFolder, 'frontend', 'welcome.html')))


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
 
app.get('/favorites', (req, res) => {
    const token = req.cookies?.token as string | undefined
 
    if (token) {
        try {
            verifyToken(token)
            return res.sendFile(
                path.join(projectFolder, 'html', 'loggedin.html')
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
