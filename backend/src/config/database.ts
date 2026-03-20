// Här skapar jag en pool av anslutningar till vår MySQL databas (gjorde en mockversion som kommer tas bort när vi kopplar mot vår riktiga MySQL databas). Poolen skapas för att effektivt hantera flera samtidiga databasförfrågningar utan att behöva öppna och stänga en anslutning varje gång. Mysql2/promise används för att kunna använda async/await syntaxen när jag sen gör databasförfrågningar i controllers och services.

import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'booknest_db'
})

export default pool
