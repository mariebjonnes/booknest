// routes kopplade till registrering, inloggning, utloggning.

import express from 'express'
import { register, login, logout } from '../controllers/auth.controller.js'
import { authenticateToken } from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.post('/logout', logout)

//testroute för JWT token. /profile route kommer vi behöva sen.
router.get('/profile', authenticateToken, (req, res) => {
    res.json({ message: 'Du är inloggad!', user: (req as any).user })
})

export default router
