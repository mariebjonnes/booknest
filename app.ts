import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import connectMongoDB from './db'
import Review from './src/models/review'

const projectFolder = path.dirname(fileURLToPath(import.meta.url))

dotenv.config()
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// API-routes FÖRST (så de inte fångas av static)

// Hämta bokdata från Gutendex (proxy för att undvika CORS + normalisera data)
app.get('/api/books/:id', async (req, res) => {
    try {
        const gutendexRes = await fetch(`https://gutendex.com/books/${req.params.id}`)
        const book = await gutendexRes.json()
        if (book.detail) {
            return res.status(404).json({ error: 'Book not found' })
        }
        // Normalisera summaries (kan vara sträng eller objekt med value)
        let description = ''
        if (book.summaries && book.summaries[0]) {
            const s = book.summaries[0]
            description = typeof s === 'string' ? s : s?.value || s?.content || ''
        }
        res.json({
            ...book,
            description
        })
    } catch (error: any) {
        res.status(500).json({ error: error.message })
    }
})

// Hämta omslagsbild (proxy - försöker flera källor)
app.get('/api/books/:id/cover', async (req, res) => {
    try {
        const id = req.params.id
        const urls = [
            `https://www.gutenberg.org/cache/epub/${id}/pg${id}.cover.medium.jpg`,
            `https://covers.openlibrary.org/b/gutenberg/${id}-M.jpg`
        ]
        const gutendexRes = await fetch(`https://gutendex.com/books/${id}`)
        const book = await gutendexRes.json()
        if (book.formats?.['image/jpeg']) {
            urls.unshift(book.formats['image/jpeg'])
        }
        const imageFormat = book.formats && Object.entries(book.formats).find(([k]) => k.startsWith('image/'))
        if (imageFormat && !urls.includes(imageFormat[1])) {
            urls.unshift(imageFormat[1])
        }
        for (const url of urls) {
            const imgRes = await fetch(url)
            if (imgRes.ok) {
                const contentType = imgRes.headers.get('content-type') || 'image/jpeg'
                res.setHeader('Content-Type', contentType)
                res.send(Buffer.from(await imgRes.arrayBuffer()))
                return
            }
        }
        res.status(404).json({ error: 'No cover found' })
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
        const deletedReview = await Review.findOneAndDelete({ reviewId: req.params.reviewId })
        if (!deletedReview) {
            return res.status(404).json({ error: 'Review not found' })
        }
        res.json({ message: 'Review deleted' })
    } catch (error: any) {
        res.status(500).json({ error: error.message })
    }
})

app.use(express.static(projectFolder))

app.get('/', (req, res) => res.sendFile(path.join(projectFolder, 'html', 'index.html')))
app.get('/loggedin', (req, res) => res.sendFile(path.join(projectFolder, 'html', 'loggedin.html')))
app.get('/review/:id', (req, res) => res.sendFile(path.join(projectFolder, 'html', 'review.html')))

const startServer = async (): Promise<void> => {
    try {
        await connectMongoDB()
        console.log('Server is now connected to MongoDB')

        const PORT = process.env.PORT || 3000

        app.listen(PORT, () => {
            console.log(
                `Server is up and running on port http://localhost:${PORT}`
            )
        })
    } catch (error: any) {
        console.error('Connection to MongoDB failed:', error.message)
        process.exit(1)
    }
}

startServer()
