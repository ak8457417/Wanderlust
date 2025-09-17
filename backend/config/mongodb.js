import mongoose from 'mongoose'

const connectDB = async () => {
    mongoose.connection.on('connected', () => {
        console.log("MongoDB connected");
    })
    await mongoose.connect('mongodb+srv://ak8457417:22311167abhishek@cluster0.n7p36.mongodb.net/hiq')
}

export default connectDB