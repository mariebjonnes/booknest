import pool from '../db.js'
import type { Genre } from '../types/genre.js'
import type { ResultSetHeader } from 'mysql2'

// Lägg till en författare
export async function createGenre(genre: Genre): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
        'INSERT INTO genres (genre) VALUES (?)',
        [genre.genre]
    )
    return result.insertId
}
