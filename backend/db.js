import mongoose from "mongoose";

//function to connect to the database
export default async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB')
}