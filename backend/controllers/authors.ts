import type { Request, Response } from 'express'
import {
    createAuthor,
    getAllAuthors,
    getAuthorById,
    updateAuthor,
    deleteAuthor
} from '../services/authors.js'

export async function createAuthorController(req: Request, res: Response) {
    try {
        const { name, birth_year, death_year } = req.body
        if (!name) {
            res.status(400).json({ error: 'Name is required' })
            return
        }
        const authorId = await createAuthor({
            name,
            birth_year: birth_year ?? null,
            death_year: death_year ?? null
        })
        res.status(201).json({ author_id: authorId, name, birth_year, death_year })
    } catch (error) {
        console.error('Error creating author:', error)
        res.status(500).json({ error: 'Failed to create author' })
    }
}

export async function getAllAuthorsController(_req: Request, res: Response) {
    try {
        const authors = await getAllAuthors()
        res.json(authors)
    } catch (error) {
        console.error('Error getting authors:', error)
        res.status(500).json({ error: 'Failed to get authors' })
    }
}

export async function getAuthorController(req: Request<{ id: string }>, res: Response) {
    try {
        const authorId = parseInt(req.params.id, 10)
        const author = await getAuthorById(authorId)
        if (!author) {
            res.status(404).json({ error: 'Author not found' })
            return
        }
        res.json(author)
    } catch (error) {
        console.error('Error getting author:', error)
        res.status(500).json({ error: 'Failed to get author' })
    }
}

export async function updateAuthorController(req: Request<{ id: string }>, res: Response) {
    try {
        const authorId = parseInt(req.params.id, 10)
        const { name, birth_year, death_year } = req.body
        if (!name) {
            res.status(400).json({ error: 'Name is required' })
            return
        }
        const updated = await updateAuthor(authorId, {
            name,
            birth_year: birth_year ?? null,
            death_year: death_year ?? null
        })
        if (!updated) {
            res.status(404).json({ error: 'Author not found' })
            return
        }
        res.json({ author_id: authorId, name, birth_year, death_year })
    } catch (error) {
        console.error('Error updating author:', error)
        res.status(500).json({ error: 'Failed to update author' })
    }
}

export async function deleteAuthorController(req: Request<{ id: string }>, res: Response) {
    try {
        const authorId = parseInt(req.params.id, 10)
        const deleted = await deleteAuthor(authorId)
        if (!deleted) {
            res.status(404).json({ error: 'Author not found' })
            return
        }
        res.json({ message: 'Author deleted' })
    } catch (error) {
        console.error('Error deleting author:', error)
        res.status(500).json({ error: 'Failed to delete author' })
    }
}
