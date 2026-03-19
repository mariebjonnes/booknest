import type { Request, Response } from 'express'
import { importBooksFromGutendex } from '../services/gutendex.js'
import { getBookByGutendexId } from '../services/books.js'

/* function parseGutendexId(raw: string | undefined): number | null {
        if (!raw) return null
        const id = parseInt(raw, 10)
        return isNaN(id) || id <= 0 ? null : id
    } */

// Import a book from Gutendex API and save to database
export async function importBook(req: Request<{ id: string }>, res: Response) {
    try {
        const gutendexId = parseInt(req.params.id, 10)
        const bookId = await importBooksFromGutendex(gutendexId)
        res.json({ bookId })
    } catch (error) {
        console.error('Error getting book:', error)
        res.status(500).json({ error: 'Failed to get book' })
    }
}
// Get a book by its gutendex ID
export async function getBook(req: Request<{ id: string }>, res: Response) {
    try {
        const gutendexId = parseInt(req.params.id, 10)
        const book = await getBookByGutendexId(gutendexId)

        if (!book) {
            res.status(404).json({ message: 'Book not found' })
            return
        }

        console.log(`Returning book "${book.title}" with id: ${book.book_id}`)
        res.json(book)
    } catch (error) {
        console.error('Error getting book:', error)
        res.status(500).json({ error: 'Failed to get book' })
    }
}
