import type { Request, Response } from 'express'
import {
    createBook,
    getAllBooksWithDetails,
    getBookWithDetails,
    getBookById,
    updateBook,
    deleteBook,
    connectBookToAuthor,
    disconnectBookFromAuthor,
    connectBookToGenre,
    disconnectBookFromGenre
} from '../services/books.js'

export async function createBookController(req: Request, res: Response) {
    try {
        const { title } = req.body
        if (!title) {
            res.status(400).json({ error: 'Title is required' })
            return
        }
        const bookId = await createBook({ title })
        res.status(201).json({ book_id: bookId, title })
    } catch (error) {
        console.error('Error creating book:', error)
        res.status(500).json({ error: 'Failed to create book' })
    }
}

export async function getAllBooksController(_req: Request, res: Response) {
    try {
        const books = await getAllBooksWithDetails()
        res.json(books)
    } catch (error) {
        console.error('Error getting books:', error)
        res.status(500).json({ error: 'Failed to get books' })
    }
}

export async function getBookController(req: Request<{ id: string }>, res: Response) {
    try {
        const bookId = parseInt(req.params.id, 10)
        const book = await getBookWithDetails(bookId)
        if (!book) {
            res.status(404).json({ error: 'Book not found' })
            return
        }
        res.json(book)
    } catch (error) {
        console.error('Error getting book:', error)
        res.status(500).json({ error: 'Failed to get book' })
    }
}

export async function updateBookController(req: Request<{ id: string }>, res: Response) {
    try {
        const bookId = parseInt(req.params.id, 10)
        const { title } = req.body
        if (!title) {
            res.status(400).json({ error: 'Title is required' })
            return
        }
        const updated = await updateBook(bookId, { title })
        if (!updated) {
            res.status(404).json({ error: 'Book not found' })
            return
        }
        res.json({ book_id: bookId, title })
    } catch (error) {
        console.error('Error updating book:', error)
        res.status(500).json({ error: 'Failed to update book' })
    }
}

export async function deleteBookController(req: Request<{ id: string }>, res: Response) {
    try {
        const bookId = parseInt(req.params.id, 10)
        const deleted = await deleteBook(bookId)
        if (!deleted) {
            res.status(404).json({ error: 'Book not found' })
            return
        }
        res.json({ message: 'Book deleted' })
    } catch (error) {
        console.error('Error deleting book:', error)
        res.status(500).json({ error: 'Failed to delete book' })
    }
}

export async function addAuthorToBookController(
    req: Request<{ bookId: string }>,
    res: Response
) {
    try {
        const bookId = parseInt(req.params.bookId, 10)
        const { author_id } = req.body
        await connectBookToAuthor(bookId, author_id)
        res.status(201).json({ message: 'Author connected to book' })
    } catch (error) {
        console.error('Error connecting author to book:', error)
        res.status(500).json({ error: 'Failed to connect author to book' })
    }
}

export async function removeAuthorFromBookController(
    req: Request<{ bookId: string; authorId: string }>,
    res: Response
) {
    try {
        const bookId = parseInt(req.params.bookId, 10)
        const authorId = parseInt(req.params.authorId, 10)
        const removed = await disconnectBookFromAuthor(bookId, authorId)
        if (!removed) {
            res.status(404).json({ error: 'Connection not found' })
            return
        }
        res.json({ message: 'Author removed from book' })
    } catch (error) {
        console.error('Error removing author from book:', error)
        res.status(500).json({ error: 'Failed to remove author from book' })
    }
}

export async function addGenreToBookController(
    req: Request<{ bookId: string }>,
    res: Response
) {
    try {
        const bookId = parseInt(req.params.bookId, 10)
        const { genre_id } = req.body
        await connectBookToGenre(bookId, genre_id)
        res.status(201).json({ message: 'Genre connected to book' })
    } catch (error) {
        console.error('Error connecting genre to book:', error)
        res.status(500).json({ error: 'Failed to connect genre to book' })
    }
}

export async function removeGenreFromBookController(
    req: Request<{ bookId: string; genreId: string }>,
    res: Response
) {
    try {
        const bookId = parseInt(req.params.bookId, 10)
        const genreId = parseInt(req.params.genreId, 10)
        const removed = await disconnectBookFromGenre(bookId, genreId)
        if (!removed) {
            res.status(404).json({ error: 'Connection not found' })
            return
        }
        res.json({ message: 'Genre removed from book' })
    } catch (error) {
        console.error('Error removing genre from book:', error)
        res.status(500).json({ error: 'Failed to remove genre from book' })
    }
}
