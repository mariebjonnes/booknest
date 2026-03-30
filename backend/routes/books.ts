import { Router } from 'express'
import {
    createBookController,
    getAllBooksController,
    getBookController,
    updateBookController,
    deleteBookController,
    addAuthorToBookController,
    removeAuthorFromBookController,
    addGenreToBookController,
    removeGenreFromBookController
} from '../controllers/books.js'

const router = Router()

router.post('/', createBookController)
router.get('/', getAllBooksController)
router.get('/:id', getBookController)
router.put('/:id', updateBookController)
router.delete('/:id', deleteBookController)

router.post('/:bookId/authors', addAuthorToBookController)
router.delete('/:bookId/authors/:authorId', removeAuthorFromBookController)

router.post('/:bookId/genres', addGenreToBookController)
router.delete('/:bookId/genres/:genreId', removeGenreFromBookController)

export default router
