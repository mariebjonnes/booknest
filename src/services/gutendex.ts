import pool from '../db.js'
import { createBook, connectBookToAuthor, connectBookToGenre } from './books.js'
import { createAuthor } from './authors.js'
import { createGenre } from './genres.js'

// Import books from Gutendex API and save to database
export async function importBooksFromGutendex(gutendexId: number) {
    try {
        const response = await fetch(
            `https://gutendex.com/books/${gutendexId}/`
        )
        const data = await response.json()

        const bookId = await createBook({
            gutendex_id: data.id,
            title: data.title
        })

        // Save authors
        for (const author of data.authors) {
            const authorId = await createAuthor({
                name: author.name,
                birth_year: author.birth_year || null,
                death_year: author.death_year || null
            })
            await connectBookToAuthor(bookId, authorId)
        }

        // Save genres
        for (const genre of data.bookshelves) {
            const genreId = await createGenre({
                genre: genre
            })
            await connectBookToGenre(bookId, genreId)
        }

        return bookId
    } catch (error) {
        console.error('Error importing book from Gutendex:', error)
        throw error
    }
}
