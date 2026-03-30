import { Router } from 'express'
import {
    createGenreController,
    getAllGenresController,
    getGenreController,
    updateGenreController,
    deleteGenreController
} from '../controllers/genres.js'

const router = Router()

router.post('/', createGenreController)
router.get('/', getAllGenresController)
router.get('/:id', getGenreController)
router.put('/:id', updateGenreController)
router.delete('/:id', deleteGenreController)

export default router
