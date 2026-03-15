import pool from '../db.js'
import type { Author } from '../types/authors.js'
import type { ResultSetHeader } from 'mysql2'

// Lägg till en författare
export async function createAuthor(author: Author) {
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO authors (name, birth_year, death_year) VALUES (?, ?, ?)',
        [author.name, author.birth_year, author.death_year]
    )
    return result.insertId
}
