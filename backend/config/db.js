const mongoose = require("mongoose")

const connectDB = async () => {
    mongoose.connection.on("error", (err) => {
        console.error(`MongoDB runtime error: ${err.message}`)
    })
    mongoose.connection.on("disconnected", () => {
        console.warn("MongoDB disconnected")
    })
    const mongoURI = process.env.MONGO_URI
    try {
        await mongoose.connect(mongoURI)
        console.log("MongoDB connected!")
    } catch(error) {
        console.error(`MongoDB connection error: ${error.message}`)
        process.exit(1);
    }
}

module.exports = connectDB