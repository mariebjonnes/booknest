import type { Request, Response } from 'express'
import {
    createGenre,
    getAllGenres,
    getGenreById,
    updateGenre,
    deleteGenre
} from '../services/genres.js'

export async function createGenreController(req: Request, res: Response) {
    try {
        const { genre } = req.body
        if (!genre) {
            res.status(400).json({ error: 'Genre is required' })
            return
        }
        const genreId = await createGenre({ genre })
        res.status(201).json({ genre_id: genreId, genre })
    } catch (error) {
        console.error('Error creating genre:', error)
        res.status(500).json({ error: 'Failed to create genre' })
    }
}

export async function getAllGenresController(_req: Request, res: Response) {
    try {
        const genres = await getAllGenres()
        res.json(genres)
    } catch (error) {
        console.error('Error getting genres:', error)
        res.status(500).json({ error: 'Failed to get genres' })
    }
}

export async function getGenreController(req: Request<{ id: string }>, res: Response) {
    try {
        const genreId = parseInt(req.params.id, 10)
        const genre = await getGenreById(genreId)
        if (!genre) {
            res.status(404).json({ error: 'Genre not found' })
            return
        }
        res.json(genre)
    } catch (error) {
        console.error('Error getting genre:', error)
        res.status(500).json({ error: 'Failed to get genre' })
    }
}

export async function updateGenreController(req: Request<{ id: string }>, res: Response) {
    try {
        const genreId = parseInt(req.params.id, 10)
        const { genre } = req.body
        if (!genre) {
            res.status(400).json({ error: 'Genre is required' })
            return
        }
        const updated = await updateGenre(genreId, { genre })
        if (!updated) {
            res.status(404).json({ error: 'Genre not found' })
            return
        }
        res.json({ genre_id: genreId, genre })
    } catch (error) {
        console.error('Error updating genre:', error)
        res.status(500).json({ error: 'Failed to update genre' })
    }
}

export async function deleteGenreController(req: Request<{ id: string }>, res: Response) {
    try {
        const genreId = parseInt(req.params.id, 10)
        const deleted = await deleteGenre(genreId)
        if (!deleted) {
            res.status(404).json({ error: 'Genre not found' })
            return
        }
        res.json({ message: 'Genre deleted' })
    } catch (error) {
        console.error('Error deleting genre:', error)
        res.status(500).json({ error: 'Failed to delete genre' })
    }
}
