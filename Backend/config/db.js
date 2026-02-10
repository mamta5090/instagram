import mongoose from 'mongoose'

const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("connect mongoose")
    } catch (error) {
        console.log("connection failed")
    }
}

export default connectDB