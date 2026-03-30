import { Router } from 'express'
import {
    addFavoriteController,
    getFavoritesController,
    deleteFavoriteController
} from '../controllers/favorites.js'

const router = Router()

router.post('/', addFavoriteController)
router.get('/:userId', getFavoritesController)
router.delete('/', deleteFavoriteController)

export default router
