import pool from '../db.js'
import type { Favorite, FavoriteRow } from '../types/favorite.js'
import type { ResultSetHeader } from 'mysql2'

// Add a book to the user's favorite list
export async function addFavoriteBook(favorite: Favorite) {
    const [existingFavorite] = await pool.execute<FavoriteRow[]>(
        'SELECT * FROM user_favorites WHERE user_id = ? AND book_id = ?',
        [favorite.user_id, favorite.book_id]
    )

    // Check if the book is already in the user's favorite list
    if (existingFavorite.length > 0 && existingFavorite[0]) {
        console.log(
            `Book with id ${favorite.book_id} is already in user ${favorite.user_id}'s favorite list.`
        )
        return existingFavorite[0]
    }

    // If not, add it to the favorite list
    const [result] = await pool.execute<ResultSetHeader>(
        'INSERT INTO user_favorites (user_id, book_id) VALUES (?, ?)',
        [favorite.user_id, favorite.book_id]
    )
    console.log(
        `Added book with id ${favorite.book_id} to user ${favorite.user_id}'s favorite list.`
    )
    return { user_id: favorite.user_id, book_id: favorite.book_id }
}

// Get all favorite books for a user
export async function favoriteByUserId(userId: number) {
    const [favorites] = await pool.execute<FavoriteRow[]>(
        'SELECT * FROM user_favorites WHERE user_id = ?',
        [userId]
    )
    console.log(
        `Retrieved ${favorites.length} favorite books for user ${userId}.`
    )
    return favorites
}

//Delete a book from the user's favorite list
export async function deleteFavoriteBook(favorite: Favorite) {
    const [result] = await pool.execute<ResultSetHeader>(
        'DELETE FROM user_favorites WHERE user_id = ? AND book_id = ?',
        [favorite.user_id, favorite.book_id]
    )
    console.log(
        `Deleted book with id ${favorite.book_id} from user ${favorite.user_id}'s favorite list.`
    )
    return result.affectedRows > 0
}
