const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    googleId: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        minlength: [3, "Name must be at least 3 characters long"]
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    picture: String,
    mobileNumber: {
        type: String,
        required: true,
        minlength: [10, "Contact number must be at least 10 digits long"],
        maxlength: [10, "Contact number must be at most 10 digits long"]
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }
}, {
    timestamps: true
})

const userModel = mongoose.model("user", userSchema)

module.exports = userModel