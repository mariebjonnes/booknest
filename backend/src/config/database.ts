// Här skapar vi en pool av anslutningar till vår MySQL databas. Detta gör vi för att effektivt hantera flera samtidiga databasförfrågningar utan att behöva öppna och stänga en anslutning varje gång. Vi använder mysql2/promise för att kunna använda async/await syntaxen när vi gör databasförfrågningar i våra controllers och services.

import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'booknest'
})

export default pool
