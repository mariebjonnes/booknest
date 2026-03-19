import { Router } from 'express'
import {
    addFavoriteController,
    getFavoritesController,
    deleteFavoriteController
} from '../controllers/favorites.js'

const router = Router()

// Post book in favorite list
router.post('/', addFavoriteController)

// Get all favorite books for a user
router.get('/:userId', getFavoritesController)

// Delete a book from the user's favorite list
router.delete('/', deleteFavoriteController)

export default router
