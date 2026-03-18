import { Router } from 'express'
import { getBook, importBook } from '../controllers/books.js'

const router = Router()

// Import a book from Gutendex API and save to database
router.post('/import/:id', importBook)

// Get a book by its gutendex ID
router.get('/:id', getBook)

export default router

/* Get favorite book */
