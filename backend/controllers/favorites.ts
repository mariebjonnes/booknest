import type { Request, Response } from 'express'
import {
    addFavoriteBook,
    favoriteByUserId,
    deleteFavoriteBook
} from '../services/favorites.js'

export async function addFavoriteController(req: Request, res: Response) {
    try {
        const { user_id, book_id } = req.body
        if (!user_id || !book_id) {
            res.status(400).json({ error: 'user_id and book_id are required' })
            return
        }
        const favorite = await addFavoriteBook({ user_id, book_id })
        res.status(201).json(favorite)
    } catch (error) {
        console.error('Error adding favorite book:', error)
        res.status(500).json({ error: 'Failed to add favorite book' })
    }
}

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

export async function deleteFavoriteController(req: Request, res: Response) {
    try {
        const { user_id, book_id } = req.body
        if (!user_id || !book_id) {
            res.status(400).json({ error: 'user_id and book_id are required' })
            return
        }
        const success = await deleteFavoriteBook({ user_id, book_id })
        if (success) {
            res.json({ message: 'Favorite removed' })
        } else {
            res.status(404).json({ error: 'Favorite not found' })
        }
    } catch (error) {
        console.error('Error deleting favorite book:', error)
        res.status(500).json({ error: 'Failed to delete favorite book' })
    }
}
