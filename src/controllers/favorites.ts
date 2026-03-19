import type { Request, Response } from 'express'
import pool from '../db.js'
import {
    addFavoriteBook,
    favoriteByUserId,
    deleteFavoriteBook
} from '../services/favorites.js'

// Add a book to the user's favorite list
export async function addFavoriteController(req: Request, res: Response) {
    try {
        const { user_id, book_id } = req.body
        const favorite = await addFavoriteBook({ user_id, book_id })
        res.json(favorite)
    } catch (error) {
        console.error('Error adding favorite book:', error)
        res.status(500).json({ error: 'Failed to add favorite book' })
    }
}

// Get all favorite books for a user
export async function getFavoritesController(
    req: Request<{ userId: string }>,
    res: Response
) {
    try {
        const userId = parseInt(req.params.userId, 10)
        const favorites = await favoriteByUserId(userId)
        res.json(favorites)
    } catch (error) {
        console.error('Error retrieving favorite books:', error)
        res.status(500).json({ error: 'Failed to retrieve favorite books' })
    }
}

// Delete a book from the user's favorite list
export async function deleteFavoriteController(req: Request, res: Response) {
    try {
        const { user_id, book_id } = req.body
        const success = await deleteFavoriteBook({ user_id, book_id })
        if (success) {
            res.json({ message: 'Favorite book deleted successfully' })
        } else {
            res.status(404).json({ message: 'Favorite book not found' })
        }
    } catch (error) {
        console.error('Error deleting favorite book:', error)
        res.status(500).json({ error: 'Failed to delete favorite book' })
    }
}
