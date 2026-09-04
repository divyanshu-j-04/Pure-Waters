const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
    customerDetails: {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'user',
            required: true
        },
        userEmail: {
            type: String,
            required: true
        },
        fullName: {
            type: String,
            required: true
        },
        phone: {
            type: String,
            required: true
        },
        address: {
            type: String,
            required: true
        },
        pincode: {
            type: String,
            required: true
        }
    },
    products: [{
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'product',
            required: true
        },
        productImg: {
        type: String,
        required: true
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
        }
    }],
    totalPrice: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'delivered', 'completed', 'cancelled'],
        default: 'pending'
    }
}, {
    timestamps: true
})

const orderModel = mongoose.model('order', orderSchema)

module.exports = orderModel