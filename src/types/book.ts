import type { RowDataPacket } from 'mysql2'
//Interface for adding a book
export interface Book {
    book_id?: number
    gutendex_id: number
    title: string
}

//Interface for book rows from the database
export interface BookRow extends RowDataPacket {
    book_id: number
    gutendex_id: number
    title: string
}
