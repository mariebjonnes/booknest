import type { UserReview } from './models/review.js'

const review: Pick<UserReview, 'userName' | 'bookId' | 'rating' | 'reviewText' | 'reviewId' | 'createdAt'> = {
    userName: 'John Doe',
    bookId: '123',
    rating: 4,
    reviewText: 'Love this book, highly recommend it!',
    reviewId: '235',
    createdAt: new Date()
}

console.log(review)
