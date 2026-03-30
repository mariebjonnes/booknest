//Importerar mongoose så den kan connecta med MongoDB, schema definerar strukturen och document
//är för typescript
import mongoose, { Schema, Document } from 'mongoose'
import { kStringMaxLength } from 'node:buffer'

//Gör strukturen till favorites, extends document gör så att typescript vet att det fjnns MongoDB fält
export interface UserFavorite extends Document{
    userId: string
    bookId: string
    title: string
    author: string
    coverUrl: string
    createdAt: Date
}

const favoriteSchema = new Schema<UserFavorite>({
    userId: {
        type: String,
        required: true
    },

    bookId: {
        type: String,
        required: true
    },

    title: {
        type: String,
        required: true
    },

    author: {
        type: String,
        default: 'Unknown'
    },

    coverUrl: {
        type: String,
        default: '' 
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
})

const Favorite = mongoose.model<UserFavorite>('Favorite', favoriteSchema)
export default Favorite