import type { Request, Response } from 'express'
import { importBooksFromGutendex } from '../services/gutendex.js'

/* Get book */
export async function importBook(req: Request, res: Response) {
    try {
        const gutendexId = parseInt(req.params.id, 10)
        const bookId = await importBooksFromGutendex(gutendexId)
        res.json({ bookId })
    } catch (error) {
        console.error('Error getting book:', error)
        res.status(500).json({ error: 'Failed to get book' })
    }
}
/* Get books */

/* Get favorite book */
