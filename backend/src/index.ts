import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.routes.js'
import path from 'path'

dotenv.config()

const app = express()

app.use(express.static(path.join(process.cwd(), 'frontend')))

// Har den här så länge
app.get('/welcome', (req, res) => {
    res.sendFile('welcome.html', { root: path.join(process.cwd(), 'frontend') })
})

app.use(cors({ origin: true, credentials: true }))
app.use(express.json())
app.use(cookieParser())
app.use(authRoutes)

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
