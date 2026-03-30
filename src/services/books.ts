import pool from '../db.js'
import type { Book, BookRow } from '../types/book.js'
import type { ResultSetHeader } from 'mysql2'

// Add a new book to the database
export async function createBook(book: Book) {
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO books (title) VALUES (?)',
        [book.title]
    )
    return result.insertId
}

export async function getAllBooks() {
    const [rows] = await pool.execute<BookRow[]>('SELECT * FROM books')
    return rows
}

export async function getAllBooksWithDetails() {
    const [rows] = await pool.execute(
        `SELECT b.book_id, b.title,
                GROUP_CONCAT(DISTINCT a.name SEPARATOR ', ') AS authors,
                GROUP_CONCAT(DISTINCT g.genre SEPARATOR ', ') AS genres
         FROM books b
         LEFT JOIN book_authors ba ON b.book_id = ba.book_id
         LEFT JOIN authors a ON ba.author_id = a.author_id
         LEFT JOIN book_genres bg ON b.book_id = bg.book_id
         LEFT JOIN genres g ON bg.genre_id = g.genre_id
         GROUP BY b.book_id, b.title`
    )
    return rows
}

export async function getBookById(bookId: number) {
    const [rows] = await pool.execute<BookRow[]>(
        'SELECT * FROM books WHERE book_id = ?',
        [bookId]
    )
    return rows[0] || null
}

export async function getBookWithDetails(bookId: number) {
    const [rows] = await pool.execute(
        `SELECT b.book_id, b.title,
                GROUP_CONCAT(DISTINCT a.name SEPARATOR ', ') AS authors,
                GROUP_CONCAT(DISTINCT g.genre SEPARATOR ', ') AS genres
         FROM books b
         LEFT JOIN book_authors ba ON b.book_id = ba.book_id
         LEFT JOIN authors a ON ba.author_id = a.author_id
         LEFT JOIN book_genres bg ON b.book_id = bg.book_id
         LEFT JOIN genres g ON bg.genre_id = g.genre_id
         WHERE b.book_id = ?
         GROUP BY b.book_id, b.title`,
        [bookId]
    )
    const result = (rows as any[])[0]
    return result || null
}

export async function updateBook(bookId: number, book: Book) {
    const [result] = await pool.execute<ResultSetHeader>(
        'UPDATE books SET title = ? WHERE book_id = ?',
        [book.title, bookId]
    )
    return result.affectedRows > 0
}

export async function deleteBook(bookId: number) {
    const [result] = await pool.execute<ResultSetHeader>(
        'DELETE FROM books WHERE book_id = ?',
        [bookId]
    )
    return result.affectedRows > 0
}

export async function connectBookToAuthor(bookId: number, authorId: number) {
    await pool.execute(
        'INSERT IGNORE INTO book_authors (book_id, author_id) VALUES (?, ?)',
        [bookId, authorId]
    )
}

export async function disconnectBookFromAuthor(bookId: number, authorId: number) {
    const [result] = await pool.execute<ResultSetHeader>(
        'DELETE FROM book_authors WHERE book_id = ? AND author_id = ?',
        [bookId, authorId]
    )
    return result.affectedRows > 0
}

export async function connectBookToGenre(bookId: number, genreId: number) {
    await pool.execute(
        'INSERT IGNORE INTO book_genres (book_id, genre_id) VALUES (?, ?)',
        [bookId, genreId]
    )
}

export async function disconnectBookFromGenre(bookId: number, genreId: number) {
    const [result] = await pool.execute<ResultSetHeader>(
        'DELETE FROM book_genres WHERE book_id = ? AND genre_id = ?',
        [bookId, genreId]
    )
    return result.affectedRows > 0
}
