import pool from '../db.js'
import type { Author, AuthorRow } from '../types/authors.js'
import type { ResultSetHeader } from 'mysql2'

// Create a new author in the database, or return the existing author's ID if they already exist

export async function createAuthor(author: Author) {
    // Check if author already exists
    const [existingAuthor] = await pool.execute<AuthorRow[]>(
        'SELECT * FROM authors WHERE name = ? AND birth_year = ? AND death_year = ?',
        [author.name, author.birth_year, author.death_year]
    )

    if (existingAuthor.length > 0 && existingAuthor[0]) {
        console.log(
            `Author "${author.name}" already exists with id: ${existingAuthor[0].author_id}`
        )
        return existingAuthor[0].author_id
    }

    // If author doesn't exist, create them
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO authors (name, birth_year, death_year) VALUES (?, ?, ?)',
        [author.name, author.birth_year, author.death_year]
    )
    console.log(`Created author "${author.name}" with id: ${result.insertId}`)
    return result.insertId
}

/* export async function createAuthor(author: Author) {
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO authors (name, birth_year, death_year) VALUES (?, ?, ?)',
        [author.name, author.birth_year, author.death_year]
    )
    return result.insertId
} */
