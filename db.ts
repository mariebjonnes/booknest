import mongoose from 'mongoose'

const connectMongoDB = async (): Promise<void> => {
    try {
        const { MONGO_USER, MONGO_PASS, MONGO_CLUSTER, MONGO_DB } = process.env

        const uri = `mongodb+srv://${MONGO_USER}:${MONGO_PASS}@${MONGO_CLUSTER}/${MONGO_DB}`

        await mongoose.connect(uri)

        console.info('Connection to DB set')
    } catch (error: any) {
        console.error('Connection to MongoDB failed:', error.message)
        process.exit(1)
    }
}

export default connectMongoDB
