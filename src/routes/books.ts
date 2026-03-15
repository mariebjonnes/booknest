import { Router } from 'express'
import { importBook } from '../controllers/books.js'

/* Get book */

const router = Router()

router.post('/import/:id', importBook)

export default router

/* Get books */

/* Get favorite book */
