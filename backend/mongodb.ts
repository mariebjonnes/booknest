import mongoose from 'mongoose'
 
const connectMongoDB = async (): Promise<void> => {
    try {
        const {
 
            MONGO_URI,
 
            MONGO_USER,
            MONGO_PASS,
            MONGO_CLUSTER,
            MONGO_DB,
 
            DB_HOST,
            DB_USER,
            DB_PASSWORD,
            DB_NAME
        } = process.env
 
        let uri: string | undefined = MONGO_URI
 
 
        if (!uri && DB_HOST) {
            const host = DB_HOST || 'localhost'
            const dbName = DB_NAME || 'booknest'
 
            if (DB_USER && DB_PASSWORD) {
                uri = `mongodb://${encodeURIComponent(DB_USER)}:${encodeURIComponent(DB_PASSWORD)}@${host}/${dbName}`
            } else {
                uri = `mongodb://${host}/${dbName}`
            }
        }
 
        if (!uri && MONGO_CLUSTER) {
            uri = `mongodb+srv://${encodeURIComponent(MONGO_USER || '')}:${encodeURIComponent(
                MONGO_PASS || ''
            )}@${MONGO_CLUSTER}/${MONGO_DB || ''}`
        }
 
        if (!uri) {
            throw new Error(
                'MongoDB connection string is missing. Set either MONGO_URI or the required MONGO_*/DB_* env vars.'
            )
        }
 
        await mongoose.connect(uri)
        console.info('Connected to MongoDB')
    } catch (error: any) {
        console.error('Connection to MongoDB failed:', error.message)
        throw error
    }
}
 
export default connectMongoDB
 
 