import pool from '../db.js'
import type { Book } from '../types/book.js'
import type { ResultSetHeader } from 'mysql2'

// Add a new book to the database
export async function createBook(book: Book) {
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO books (gutendex_id, title) VALUES (?, ?)',
        [book.gutendex_id, book.title]
    )
    return result.insertId
}

// Connect a book to an author
export async function connectBookToAuthor(bookId: number, authorId: number) {
    await pool.execute(
        'INSERT INTO book_authors (book_id, author_id) VALUES (?, ?)',
        [bookId, authorId]
    )
}

// Connect a book to a genre
export async function connectBookToGenre(bookId: number, genreId: number) {
    await pool.execute(
        'INSERT INTO book_genres (book_id, genre_id) VALUES (?, ?)',
        [bookId, genreId]
    )
}
