import pool from '../db.js'
import type { Genre, GenreRow } from '../types/genre.js'
import type { ResultSetHeader } from 'mysql2'

// Create a new genre in the database, or return the existing genre's ID if it already exists
export async function createGenre(genre: Genre) {
    // Check if genre already exists
    const [existingGenre] = await pool.execute<GenreRow[]>(
        'SELECT * FROM genres WHERE genre = ?',
        [genre.genre]
    )

    if (existingGenre.length > 0 && existingGenre[0]) {
        console.log(
            `Genre "${genre.genre}" already exists with id: ${existingGenre[0].genre_id}`
        )
        return existingGenre[0].genre_id
    }

    // If genre doesn't exist, create it
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO genres (genre) VALUES (?)',
        [genre.genre]
    )
    console.log(`Created genre "${genre.genre}" with id: ${result.insertId}`)
    return result.insertId
}

/* export async function createGenre(genre: Genre): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
        'INSERT INTO genres (genre) VALUES (?)',
        [genre.genre]
    )
    return result.insertId
} */
