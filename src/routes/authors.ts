import { Router } from 'express'
import {
    createAuthorController,
    getAllAuthorsController,
    getAuthorController,
    updateAuthorController,
    deleteAuthorController
} from '../controllers/authors.js'

const router = Router()

router.post('/', createAuthorController)
router.get('/', getAllAuthorsController)
router.get('/:id', getAuthorController)
router.put('/:id', updateAuthorController)
router.delete('/:id', deleteAuthorController)

export default router
