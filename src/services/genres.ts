import pool from '../db.js'
import type { Genre, GenreRow } from '../types/genre.js'
import type { ResultSetHeader } from 'mysql2'

export async function createGenre(genre: Genre) {
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO genres (genre) VALUES (?)',
        [genre.genre]
    )
    return result.insertId
}

export async function getAllGenres() {
    const [rows] = await pool.execute<GenreRow[]>('SELECT * FROM genres')
    return rows
}

export async function getGenreById(genreId: number) {
    const [rows] = await pool.execute<GenreRow[]>(
        'SELECT * FROM genres WHERE genre_id = ?',
        [genreId]
    )
    return rows[0] || null
}

export async function updateGenre(genreId: number, genre: Genre) {
    const [result] = await pool.execute<ResultSetHeader>(
        'UPDATE genres SET genre = ? WHERE genre_id = ?',
        [genre.genre, genreId]
    )
    return result.affectedRows > 0
}

export async function deleteGenre(genreId: number) {
    const [result] = await pool.execute<ResultSetHeader>(
        'DELETE FROM genres WHERE genre_id = ?',
        [genreId]
    )
    return result.affectedRows > 0
}
