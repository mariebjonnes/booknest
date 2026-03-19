import mongoose, { Schema, Document } from 'mongoose'

export interface UserReview {
    userName: string
    bookId: string
    rating: number
    reviewText: string
    reviewId: string
    createdAt: Date
}

export interface UserReviewDocument extends UserReview, Document {}

const reviewSchema = new Schema<UserReviewDocument>({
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

const Review = mongoose.model<UserReviewDocument>('Review', reviewSchema)
export default Review
