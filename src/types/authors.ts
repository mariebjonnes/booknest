import type { RowDataPacket } from 'mysql2'

// Interface for author
export interface Author {
    author_id?: number
    name: string
    birth_year: number | null
    death_year: number | null
}

// Interface for author rows from the database
export interface AuthorRow extends RowDataPacket {
    author_id: number
    name: string
    birth_year: number | null
    death_year: number | null
}
