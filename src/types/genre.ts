import type { RowDataPacket } from 'mysql2'

// Interface for genres
export interface Genre {
    genre_id?: number
    genre: string
}

// Interface for genre rows from the database
export interface GenreRow extends RowDataPacket {
    genre_id: number
    genre: string
}
