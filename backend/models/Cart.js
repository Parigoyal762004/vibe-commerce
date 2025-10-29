const mongoose = require('mongoose');

const CartSchema = new mongoose.Schema({
    userId: {
        type: String,
        default: 'mock-user-001'
    },
    items: [{
        productId: {
            type: Number,
            required: true
        },
        title: String,
        price: Number,
        image: String,
        quantity: {
            type: Number,
            default: 1
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Cart', CartSchema);