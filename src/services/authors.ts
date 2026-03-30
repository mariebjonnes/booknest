import pool from '../db.js'
import type { Author, AuthorRow } from '../types/authors.js'
import type { ResultSetHeader } from 'mysql2'

export async function createAuthor(author: Author) {
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO authors (name, birth_year, death_year) VALUES (?, ?, ?)',
        [author.name, author.birth_year, author.death_year]
    )
    return result.insertId
}

export async function getAllAuthors() {
    const [rows] = await pool.execute<AuthorRow[]>('SELECT * FROM authors')
    return rows
}

export async function getAuthorById(authorId: number) {
    const [rows] = await pool.execute<AuthorRow[]>(
        'SELECT * FROM authors WHERE author_id = ?',
        [authorId]
    )
    return rows[0] || null
}

export async function updateAuthor(authorId: number, author: Author) {
    const [result] = await pool.execute<ResultSetHeader>(
        'UPDATE authors SET name = ?, birth_year = ?, death_year = ? WHERE author_id = ?',
        [author.name, author.birth_year, author.death_year, authorId]
    )
    return result.affectedRows > 0
}

export async function deleteAuthor(authorId: number) {
    const [result] = await pool.execute<ResultSetHeader>(
        'DELETE FROM authors WHERE author_id = ?',
        [authorId]
    )
    return result.affectedRows > 0
}
