import pool from '../db.js'
import type { Favorite, FavoriteRow } from '../types/favorite.js'
import type { ResultSetHeader } from 'mysql2'

export async function addFavoriteBook(favorite: Favorite) {
    const [existingFavorite] = await pool.execute<FavoriteRow[]>(
        'SELECT * FROM user_favorites WHERE user_id = ? AND book_id = ?',
        [favorite.user_id, favorite.book_id]
    )

    if (existingFavorite.length > 0 && existingFavorite[0]) {
        return existingFavorite[0]
    }

    await pool.execute<ResultSetHeader>(
        'INSERT INTO user_favorites (user_id, book_id) VALUES (?, ?)',
        [favorite.user_id, favorite.book_id]
    )
    return { user_id: favorite.user_id, book_id: favorite.book_id }
}

export async function favoriteByUserId(userId: number) {
    const [favorites] = await pool.execute(
        `SELECT uf.user_id, uf.book_id, b.title,
                GROUP_CONCAT(DISTINCT a.name SEPARATOR ', ') AS authors,
                GROUP_CONCAT(DISTINCT g.genre SEPARATOR ', ') AS genres
         FROM user_favorites uf
         JOIN books b ON uf.book_id = b.book_id
         LEFT JOIN book_authors ba ON b.book_id = ba.book_id
         LEFT JOIN authors a ON ba.author_id = a.author_id
         LEFT JOIN book_genres bg ON b.book_id = bg.book_id
         LEFT JOIN genres g ON bg.genre_id = g.genre_id
         WHERE uf.user_id = ?
         GROUP BY uf.user_id, uf.book_id, b.title`,
        [userId]
    )
    return favorites
}

export async function deleteFavoriteBook(favorite: Favorite) {
    const [result] = await pool.execute<ResultSetHeader>(
        'DELETE FROM user_favorites WHERE user_id = ? AND book_id = ?',
        [favorite.user_id, favorite.book_id]
    )
    return result.affectedRows > 0
}
