//Importerar mongoose så den kan connecta med MongoDB, schema definerar strukturen och document
//är för typescript
import mongoose, { Schema, Document } from 'mongoose'

export interface UserReview extends Document {
    userName: string
    bookId: string
    rating: number
    reviewText: string
    reviewId: string
    createdAt: Date
}

const reviewSchema = new Schema<UserReview>({
    userName: {
        type: String,
        required: true
    },

    bookId: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    reviewText: {
        type: String,
        required: true
    },
    reviewId: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const Review = mongoose.model<UserReview>('Review', reviewSchema)
export default Review
