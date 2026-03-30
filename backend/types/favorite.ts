import type { RowDataPacket } from 'mysql2'

export interface Favorite {
    user_id: number
    book_id: number
}

export interface FavoriteRow extends RowDataPacket {
    user_id: number
    book_id: number
}
