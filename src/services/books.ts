import pool from '../db.js'
import type { Book } from '../types/book.js'
import type { ResultSetHeader } from 'mysql2'

// Lägg till en bok
export async function createBook(book: Book) {
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO books (gutendex_id, title, publication_year, description, cover_url) VALUES (?, ?, ?, ?, ?)',
        [
            book.gutendex_id,
            book.title,
            book.publication_year,
            book.description,
            book.cover_url
        ]
    )
    return result.insertId
}
