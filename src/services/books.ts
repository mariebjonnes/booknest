import pool from '../db.js'
import type { Book, BookRow } from '../types/book.js'
import type { ResultSetHeader } from 'mysql2'

// Add a new book to the database
export async function createBook(book: Book) {
    // Check if book already exists
    const [existingBook] = await pool.execute<BookRow[]>(
        'SELECT * FROM books WHERE gutendex_id = ?',
        [book.gutendex_id]
    )

    if (existingBook.length > 0 && existingBook[0]) {
        console.log(
            `Book "${book.title}" already exists with id: ${existingBook[0].book_id}`
        )
        return existingBook[0].book_id
    }

    // If book doesn't exist, create it
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT IGNORE INTO books (gutendex_id, title) VALUES (?, ?)',
        [book.gutendex_id, book.title]
    )
    console.log(`Created book "${book.title}" with id: ${result.insertId}`)
    return result.insertId
}

// Connect a book to an author
export async function connectBookToAuthor(bookId: number, authorId: number) {
    await pool.execute(
        'INSERT IGNORE INTO book_authors (book_id, author_id) VALUES (?, ?)',
        [bookId, authorId]
    )
}

// Connect a book to a genre
export async function connectBookToGenre(bookId: number, genreId: number) {
    await pool.execute(
        'INSERT IGNORE INTO book_genres (book_id, genre_id) VALUES (?, ?)',
        [bookId, genreId]
    )
}

// Get a book by its gutendex ID
export async function getBookByGutendexId(gutendexId: number) {
    const [existingBook] = await pool.execute<BookRow[]>(
        'SELECT * FROM books WHERE gutendex_id = ?',
        [gutendexId]
    )
    if (existingBook.length > 0 && existingBook[0]) {
        console.log(
            `Found book "${existingBook[0].title}" with id: ${existingBook[0].book_id}`
        )
        return existingBook[0]
    }
    console.log(`No book found with gutendex_id: ${gutendexId}`)
    return null
}
