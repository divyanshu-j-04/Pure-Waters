const mongoose = require('mongoose');

async function connectDB() {

    if(!process.env.MONGODB_URI) {
        console.log("Mongo URI is not defined in the environment variables")
    }

     await mongoose.connect(process.env.MONGODB_URI)
        .then(() => console.log("Database connected successfully"))
        .catch((err) => {console.log("Database connection failed", err)})
}

module.exports = connectDB