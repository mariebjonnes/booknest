//Interface for adding a book
export interface Book {
    book_id?: number
    gutendex_id: number
    title: string
    publication_year: number | null
    description: string | null
    cover_url: string | null
}
