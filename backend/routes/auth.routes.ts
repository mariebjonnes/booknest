// routes kopplade till registrering, inloggning, utloggning.

import express from 'express'
import { register, login, logout } from '../controllers/auth.controller.js'
import { authenticateToken } from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.post('/logout', logout)

//Vi kommer behöva en GET /profile route tex....

export default router
